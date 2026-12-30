import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  onAuthStateChanged,
  signInWithPopup,
  signOut,
  type User,
} from 'firebase/auth';
import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  orderBy,
  query,
  serverTimestamp,
  updateDoc,
  type Timestamp,
} from 'firebase/firestore';
import {
  ArrowLeft,
  Download,
  Loader2,
  LogOut,
  Mail,
  MessageCircle,
  Phone,
  RefreshCw,
  Search,
  ShieldAlert,
  Trash2,
  X,
} from 'lucide-react';
import { AdflectLogo } from './AdflectLogo';
import {
  auth,
  BOOTSTRAP_ADMIN_EMAIL,
  db,
  googleProvider,
  handleFirestoreError,
  OperationType,
} from '../lib/firebase';
import { ENQUIRY_LIMITS, type EnquiryStatus } from '../lib/validation';

interface EnquiryRecord {
  id: string;
  name: string;
  phone: string;
  email: string;
  interestedCourse: string;
  message: string;
  status: EnquiryStatus;
  adminNotes: string;
  createdAt: Date | null;
}

interface AdminDashboardProps {
  onBackHome: () => void;
}

const STATUS_OPTIONS: { value: 'all' | EnquiryStatus; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'new', label: 'New' },
  { value: 'contacted', label: 'Contacted' },
  { value: 'enrolled', label: 'Enrolled' },
  { value: 'archived', label: 'Archived' },
];

function statusLabel(status: EnquiryStatus): { text: string; classes: string } {
  switch (status) {
    case 'new':
      return { text: 'New', classes: 'text-blue-700' };
    case 'contacted':
      return { text: 'Contacted', classes: 'text-amber-700' };
    case 'enrolled':
      return { text: 'Enrolled', classes: 'text-emerald-700' };
    case 'archived':
      return { text: 'Archived', classes: 'text-slate-500' };
  }
}

export function AdminDashboard({ onBackHome }: AdminDashboardProps) {
  const [authReady, setAuthReady] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [isAuthorizedAdmin, setIsAuthorizedAdmin] = useState(false);
  const [checkingRole, setCheckingRole] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  const [enquiries, setEnquiries] = useState<EnquiryRecord[]>([]);
  const [loadingData, setLoadingData] = useState(false);
  const [dataError, setDataError] = useState<string | null>(null);

  const [statusFilter, setStatusFilter] = useState<'all' | EnquiryStatus>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selected, setSelected] = useState<EnquiryRecord | null>(null);
  const [draftStatus, setDraftStatus] = useState<EnquiryStatus>('new');
  const [draftNotes, setDraftNotes] = useState('');
  const [saving, setSaving] = useState(false);
  const [saveFeedback, setSaveFeedback] = useState<string | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (nextUser) => {
      setUser(nextUser);
      setAuthReady(true);
      setDataError(null);
      setEnquiries([]);
      setSelected(null);

      if (!nextUser) {
        setIsAuthorizedAdmin(false);
        return;
      }

      if (!nextUser.emailVerified) {
        setIsAuthorizedAdmin(false);
        return;
      }

      if (nextUser.email === BOOTSTRAP_ADMIN_EMAIL) {
        setIsAuthorizedAdmin(true);
        return;
      }

      setCheckingRole(true);
      try {
        const adminSnap = await getDoc(doc(db, 'admins', nextUser.uid));
        setIsAuthorizedAdmin(adminSnap.exists());
      } catch {
        setIsAuthorizedAdmin(false);
      } finally {
        setCheckingRole(false);
      }
    });
    return unsub;
  }, []);

  const loadEnquiries = useCallback(async () => {
    if (!auth.currentUser || !isAuthorizedAdmin) return;
    setLoadingData(true);
    setDataError(null);
    const path = 'enquiries';
    try {
      const q = query(
        collection(db, path),
        orderBy('createdAt', 'desc'),
        limit(100)
      );
      const snap = await getDocs(q);
      const items: EnquiryRecord[] = snap.docs.map((d) => {
        const data = d.data();
        const ts = data.createdAt as Timestamp | undefined;
        return {
          id: d.id,
          name: String(data.name ?? ''),
          phone: String(data.phone ?? ''),
          email: String(data.email ?? ''),
          interestedCourse: String(data.interestedCourse ?? ''),
          message: String(data.message ?? ''),
          status: (data.status as EnquiryStatus) || 'new',
          adminNotes: String(data.adminNotes ?? ''),
          createdAt: ts && typeof ts.toDate === 'function' ? ts.toDate() : null,
        };
      });
      setEnquiries(items);
    } catch (error) {
      try {
        handleFirestoreError(error, OperationType.LIST, path);
      } catch {
        setDataError('Could not load enquiries. Verify your admin permissions and try again.');
      }
    } finally {
      setLoadingData(false);
    }
  }, [isAuthorizedAdmin]);

  useEffect(() => {
    if (authReady && isAuthorizedAdmin) {
      void loadEnquiries();
    }
  }, [authReady, isAuthorizedAdmin, loadEnquiries]);

  const handleSignIn = async () => {
    setAuthError(null);
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (error) {
      const message =
        error instanceof Error && error.message.includes('popup-closed')
          ? 'Sign-in popup was closed before finishing.'
          : 'Unable to sign in with Google. Please allow popups and try again.';
      setAuthError(message);
    }
  };

  const handleSignOut = async () => {
    await signOut(auth);
  };

  const openDetail = (record: EnquiryRecord) => {
    setSelected(record);
    setDraftStatus(record.status);
    setDraftNotes(record.adminNotes);
    setSaveFeedback(null);
    setConfirmDeleteId(null);
  };

  const handleSaveChanges = async () => {
    if (!selected) return;
    setSaving(true);
    setSaveFeedback(null);
    const trimmedNotes = draftNotes.trim().slice(0, ENQUIRY_LIMITS.adminNotes.max);
    const path = `enquiries/${selected.id}`;
    try {
      await updateDoc(doc(db, 'enquiries', selected.id), {
        status: draftStatus,
        adminNotes: trimmedNotes,
        updatedAt: serverTimestamp(),
      });
      setEnquiries((prev) =>
        prev.map((item) =>
          item.id === selected.id
            ? { ...item, status: draftStatus, adminNotes: trimmedNotes }
            : item
        )
      );
      setSelected((prev) =>
        prev ? { ...prev, status: draftStatus, adminNotes: trimmedNotes } : null
      );
      setSaveFeedback('Changes saved.');
    } catch (error) {
      try {
        handleFirestoreError(error, OperationType.UPDATE, path);
      } catch {
        setSaveFeedback('Failed to save changes. Please retry.');
      }
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    setDeletingId(id);
    const path = `enquiries/${id}`;
    try {
      await deleteDoc(doc(db, 'enquiries', id));
      setEnquiries((prev) => prev.filter((item) => item.id !== id));
      if (selected?.id === id) setSelected(null);
      setConfirmDeleteId(null);
    } catch (error) {
      try {
        handleFirestoreError(error, OperationType.DELETE, path);
      } catch {
        setDataError('Could not delete enquiry. Please retry.');
      }
    } finally {
      setDeletingId(null);
    }
  };

  const filteredEnquiries = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return enquiries.filter((item) => {
      if (statusFilter !== 'all' && item.status !== statusFilter) return false;
      if (!q) return true;
      return (
        item.name.toLowerCase().includes(q) ||
        item.email.toLowerCase().includes(q) ||
        item.phone.toLowerCase().includes(q) ||
        item.interestedCourse.toLowerCase().includes(q)
      );
    });
  }, [enquiries, statusFilter, searchQuery]);

  const counts = useMemo(() => {
    return {
      total: enquiries.length,
      newCount: enquiries.filter((e) => e.status === 'new').length,
      contacted: enquiries.filter((e) => e.status === 'contacted').length,
      enrolled: enquiries.filter((e) => e.status === 'enrolled').length,
    };
  }, [enquiries]);

  const exportCsv = () => {
    const escape = (val: string) => `"${val.replace(/"/g, '""')}"`;
    const headers = ['Date', 'Name', 'Phone', 'Email', 'Course', 'Status', 'Message', 'Admin Notes'];
    const rows = filteredEnquiries.map((e) => [
      e.createdAt ? e.createdAt.toISOString() : '',
      e.name,
      e.phone,
      e.email,
      e.interestedCourse,
      e.status,
      e.message,
      e.adminNotes,
    ]);
    const csv = [headers, ...rows].map((row) => row.map(escape).join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `adflect-enquiries-${new Date().toISOString().slice(0, 10)}.csv`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      {/* Top Bar */}
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-5 sm:px-8">
          <button
            type="button"
            onClick={onBackHome}
            className="flex items-center gap-3 whitespace-nowrap shrink-0"
          >
            <AdflectLogo variant="dark" />
          </button>

          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onBackHome}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3.5 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 whitespace-nowrap"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Back to Website
            </button>
            {user && (
              <button
                type="button"
                onClick={handleSignOut}
                className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-3.5 py-2 text-sm font-medium text-white transition-colors hover:bg-slate-800 whitespace-nowrap"
              >
                <LogOut className="h-4 w-4" aria-hidden="true" />
                Sign Out
              </button>
            )}
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-5 py-10 sm:px-8">
        {!authReady || checkingRole ? (
          <div className="flex min-h-[360px] flex-col items-center justify-center gap-3 text-slate-600">
            <Loader2 className="h-6 w-6 animate-spin text-blue-600" aria-hidden="true" />
            <p className="text-sm font-medium">Verifying session...</p>
          </div>
        ) : !user ? (
          <div className="mx-auto max-w-md rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-xs mt-8">
            <h1 className="font-display text-2xl font-bold text-slate-950">
              Admin Enquiry Console
            </h1>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
              Sign in with your verified administrator Google account to view, update, and export student enquiries.
            </p>
            {authError && (
              <p className="mt-4 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-700">
                {authError}
              </p>
            )}
            <button
              type="button"
              onClick={handleSignIn}
              className="mt-6 flex w-full items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-700 whitespace-nowrap"
            >
              Sign in with Google
            </button>
          </div>
        ) : !isAuthorizedAdmin ? (
          <div className="mx-auto max-w-md rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-xs mt-8">
            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-amber-50 text-amber-700">
              <ShieldAlert className="h-6 w-6" aria-hidden="true" />
            </div>
            <h1 className="font-display text-xl font-bold text-slate-950">
              Restricted Access
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Signed in as <span className="font-medium text-slate-900">{user.email}</span>. This account does not have administrator permissions for ADFLECT enquiries.
            </p>
            <div className="mt-6 flex flex-col gap-2.5 sm:flex-row sm:justify-center">
              <button
                type="button"
                onClick={handleSignOut}
                className="rounded-lg bg-slate-900 px-5 py-2.5 text-sm font-medium text-white hover:bg-slate-800 whitespace-nowrap"
              >
                Switch Account
              </button>
              <button
                type="button"
                onClick={onBackHome}
                className="rounded-lg border border-slate-200 px-5 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 whitespace-nowrap"
              >
                Return Home
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-8">
            {/* Heading & actions */}
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <h1 className="font-display text-3xl font-bold tracking-tight text-slate-950">
                  Enquiries Dashboard
                </h1>
                <p className="mt-1 text-sm text-slate-600">
                  Signed in as {user.email}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => void loadEnquiries()}
                  disabled={loadingData}
                  className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 disabled:opacity-60 whitespace-nowrap"
                >
                  <RefreshCw
                    className={`h-4 w-4 ${loadingData ? 'animate-spin' : ''}`}
                    aria-hidden="true"
                  />
                  Refresh
                </button>
                <button
                  type="button"
                  onClick={exportCsv}
                  disabled={filteredEnquiries.length === 0}
                  className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-blue-700 disabled:opacity-50 whitespace-nowrap"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  Export CSV
                </button>
              </div>
            </div>

            {/* KPI Strip */}
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <div className="rounded-xl border border-slate-200 bg-white p-5">
                <p className="text-xs font-medium text-slate-500">Total Enquiries</p>
                <p className="mt-1.5 font-display text-3xl font-bold text-slate-950 tabular-nums">
                  {counts.total}
                </p>
              </div>
              <div className="rounded-xl border border-slate-200 bg-white p-5">
                <p className="text-xs font-medium text-slate-500">New Leads</p>
                <p className="mt-1.5 font-display text-3xl font-bold text-blue-600 tabular-nums">
                  {counts.newCount}
                </p>
              </div>
              <div className="rounded-xl border border-slate-200 bg-white p-5">
                <p className="text-xs font-medium text-slate-500">Contacted</p>
                <p className="mt-1.5 font-display text-3xl font-bold text-amber-700 tabular-nums">
                  {counts.contacted}
                </p>
              </div>
              <div className="rounded-xl border border-slate-200 bg-white p-5">
                <p className="text-xs font-medium text-slate-500">Enrolled</p>
                <p className="mt-1.5 font-display text-3xl font-bold text-emerald-700 tabular-nums">
                  {counts.enrolled}
                </p>
              </div>
            </div>

            {/* Filter Toolbar */}
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div className="flex flex-wrap items-center gap-1 rounded-lg bg-slate-200/70 p-1">
                {STATUS_OPTIONS.map((opt) => (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => setStatusFilter(opt.value)}
                    className={`rounded-md px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                      statusFilter === opt.value
                        ? 'bg-white text-slate-950 shadow-xs'
                        : 'text-slate-600 hover:text-slate-950'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>

              <div className="relative w-full lg:max-w-xs">
                <Search
                  className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search name, email, course..."
                  aria-label="Search enquiries"
                  className="w-full rounded-lg border border-slate-300 bg-white py-2 pl-9 pr-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/15"
                />
              </div>
            </div>

            {dataError && (
              <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                {dataError}
              </div>
            )}

            {/* Table */}
            <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
              {loadingData && enquiries.length === 0 ? (
                <div className="flex items-center justify-center gap-2 py-16 text-sm text-slate-500">
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                  Loading enquiries...
                </div>
              ) : filteredEnquiries.length === 0 ? (
                <div className="py-16 text-center px-6">
                  <p className="font-display text-base font-semibold text-slate-900">
                    No matching enquiries
                  </p>
                  <p className="mt-1 text-sm text-slate-500">
                    {enquiries.length === 0
                      ? 'Submitted website enquiries will appear here automatically.'
                      : 'Try clearing your search term or switching status tabs.'}
                  </p>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[760px] text-left text-sm">
                    <thead className="border-b border-slate-200 bg-slate-50/80 text-xs font-semibold text-slate-600">
                      <tr>
                        <th className="px-5 py-3.5">Date</th>
                        <th className="px-5 py-3.5">Applicant</th>
                        <th className="px-5 py-3.5">Interested Course</th>
                        <th className="px-5 py-3.5">Contact</th>
                        <th className="px-5 py-3.5">Status</th>
                        <th className="px-5 py-3.5 text-right">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {filteredEnquiries.map((item) => {
                        const s = statusLabel(item.status);
                        return (
                          <tr
                            key={item.id}
                            className="transition-colors hover:bg-slate-50/80"
                          >
                            <td className="px-5 py-4 font-mono text-xs text-slate-500 tabular-nums whitespace-nowrap">
                              {item.createdAt
                                ? item.createdAt.toLocaleDateString('en-IN', {
                                    day: '2-digit',
                                    month: 'short',
                                    year: 'numeric',
                                  })
                                : 'Pending'}
                            </td>
                            <td className="px-5 py-4 font-medium text-slate-950">
                              {item.name}
                            </td>
                            <td className="px-5 py-4 text-slate-700 max-w-[240px] truncate">
                              {item.interestedCourse}
                            </td>
                            <td className="px-5 py-4 text-slate-600">
                              <span className="font-mono text-xs tabular-nums block">
                                {item.phone}
                              </span>
                              <span className="text-xs text-slate-500 block truncate max-w-[200px]">
                                {item.email}
                              </span>
                            </td>
                            <td className="px-5 py-4">
                              <span className={`text-xs font-semibold ${s.classes}`}>
                                {s.text}
                              </span>
                            </td>
                            <td className="px-5 py-4 text-right">
                              <button
                                type="button"
                                onClick={() => openDetail(item)}
                                className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-800 transition-colors hover:border-blue-300 hover:text-blue-700 whitespace-nowrap"
                              >
                                Manage
                              </button>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        )}
      </main>

      {/* Enquiry Detail & Management Drawer */}
      {selected && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-slate-950/55 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          onClick={() => setSelected(null)}
        >
          <div
            className="flex h-full w-full max-w-md flex-col bg-white shadow-2xl overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 flex items-center justify-between border-b border-slate-200 bg-white px-6 py-4">
              <h2 className="font-display text-lg font-bold text-slate-950">
                Manage Enquiry
              </h2>
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close drawer"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-100"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="flex-1 space-y-6 p-6">
              <div>
                <h3 className="font-display text-xl font-bold text-slate-950">
                  {selected.name}
                </h3>
                <p className="mt-1 text-sm font-medium text-blue-700">
                  {selected.interestedCourse}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  <a
                    href={`tel:${selected.phone.replace(/\s+/g, '')}`}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 whitespace-nowrap"
                  >
                    <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                    Call
                  </a>
                  <a
                    href={`mailto:${selected.email}`}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 whitespace-nowrap"
                  >
                    <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                    Email
                  </a>
                  <a
                    href={`https://wa.me/${selected.phone.replace(/\D/g, '')}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-cyan-200 bg-cyan-50 px-3 py-1.5 text-xs font-medium text-cyan-800 hover:bg-cyan-100 whitespace-nowrap"
                  >
                    <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                    WhatsApp
                  </a>
                </div>
              </div>

              <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4">
                <p className="text-xs font-semibold text-slate-500">Message</p>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-700 whitespace-pre-wrap">
                  {selected.message || 'No additional message provided.'}
                </p>
              </div>

              <div className="space-y-4">
                <div>
                  <label
                    htmlFor="admin-status"
                    className="mb-1.5 block text-sm font-medium text-slate-800"
                  >
                    Pipeline Status
                  </label>
                  <select
                    id="admin-status"
                    value={draftStatus}
                    onChange={(e) => setDraftStatus(e.target.value as EnquiryStatus)}
                    className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-950 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/15"
                  >
                    <option value="new">New</option>
                    <option value="contacted">Contacted</option>
                    <option value="enrolled">Enrolled</option>
                    <option value="archived">Archived</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="admin-notes"
                    className="mb-1.5 block text-sm font-medium text-slate-800"
                  >
                    Internal Follow-Up Notes
                  </label>
                  <textarea
                    id="admin-notes"
                    rows={4}
                    maxLength={ENQUIRY_LIMITS.adminNotes.max}
                    value={draftNotes}
                    onChange={(e) => setDraftNotes(e.target.value)}
                    placeholder="Log call summary, cohort preference, or next follow-up..."
                    className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-950 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/15"
                  />
                </div>

                {saveFeedback && (
                  <p className="text-xs font-medium text-blue-700">{saveFeedback}</p>
                )}

                <button
                  type="button"
                  onClick={() => void handleSaveChanges()}
                  disabled={saving}
                  className="flex w-full items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700 disabled:opacity-60 whitespace-nowrap"
                >
                  {saving ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                      Saving...
                    </>
                  ) : (
                    'Save Changes'
                  )}
                </button>
              </div>

              <div className="border-t border-slate-200 pt-5">
                {confirmDeleteId === selected.id ? (
                  <div className="flex items-center justify-between gap-3 rounded-lg border border-red-200 bg-red-50 p-3">
                    <span className="text-xs font-medium text-red-700">
                      Permanently delete this enquiry?
                    </span>
                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => setConfirmDeleteId(null)}
                        className="rounded-md px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-white"
                      >
                        Cancel
                      </button>
                      <button
                        type="button"
                        disabled={deletingId === selected.id}
                        onClick={() => void handleDelete(selected.id)}
                        className="rounded-md bg-red-600 px-3 py-1 text-xs font-semibold text-white hover:bg-red-700 disabled:opacity-60"
                      >
                        {deletingId === selected.id ? 'Deleting...' : 'Confirm'}
                      </button>
                    </div>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => setConfirmDeleteId(selected.id)}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-red-600 hover:text-red-700"
                  >
                    <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                    Delete enquiry
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
