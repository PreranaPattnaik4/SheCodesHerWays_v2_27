'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import {
  GoogleAuthProvider,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
} from 'firebase/auth';
import {
  ArrowLeft,
  Loader2,
  LogOut,
  RefreshCw,
  Search,
  ShieldCheck,
} from 'lucide-react';
import { useFirebase } from '@/firebase/provider';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import { useToast } from '@/hooks/use-toast';
import {
  approveHerStory,
  checkIsHerStoryAdmin,
  deleteHerStoryAndImage,
  fetchAllStoriesForAdmin,
  rejectHerStory,
  unpublishHerStory,
  updateHerStoryContent,
} from '@/lib/herstory/client';
import {
  HERSTORY_CATEGORIES,
  HERSTORY_LIMITS,
  formatStoryDate,
  isSafeHttpUrl,
  type HerStory,
  type HerStoryCategory,
} from '@/lib/herstory/types';
import {
  buildStoryExcerpt,
  countWords,
  sanitizePlainText,
  sanitizeStoryHtml,
} from '@/lib/herstory/sanitize';
import { PendingStoryList } from './pending-story-list';
import { PublishedStoryList } from './published-story-list';
import { StoryCategorySelect } from './story-category-select';

export function StoryAdminDashboard() {
  const { auth, firestore, user, isUserLoading } = useFirebase();
  const { toast } = useToast();

  const [checkingAdmin, setCheckingAdmin] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [stories, setStories] = useState<HerStory[]>([]);
  const [loadingStories, setLoadingStories] = useState(false);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [busyId, setBusyId] = useState<string | null>(null);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState<string | null>(null);
  const [signingIn, setSigningIn] = useState(false);

  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [sortOrder, setSortOrder] = useState<'newest' | 'oldest'>('newest');

  const [viewingStory, setViewingStory] = useState<HerStory | null>(null);
  const [rejectingStory, setRejectingStory] = useState<HerStory | null>(null);
  const [rejectNotes, setRejectNotes] = useState('');
  const [deletingStory, setDeletingStory] = useState<HerStory | null>(null);
  const [editingStory, setEditingStory] = useState<HerStory | null>(null);
  const [editTitle, setEditTitle] = useState('');
  const [editAuthor, setEditAuthor] = useState('');
  const [editCategory, setEditCategory] = useState<HerStoryCategory>('Other');
  const [editContent, setEditContent] = useState('');
  const [editNotes, setEditNotes] = useState('');

  const loadStories = useCallback(async () => {
    setLoadingStories(true);
    setLoadError(null);
    try {
      const list = await fetchAllStoriesForAdmin(firestore, auth, 200);
      setStories(list);
    } catch {
      setLoadError(
        'Could not load stories. Please ensure Firestore security rules have been deployed for this project.'
      );
    } finally {
      setLoadingStories(false);
    }
  }, [firestore, auth]);

  useEffect(() => {
    if (isUserLoading) return;
    if (!user) {
      setIsAdmin(false);
      setStories([]);
      return;
    }

    let active = true;
    setCheckingAdmin(true);
    checkIsHerStoryAdmin(firestore, auth)
      .then((allowed) => {
        if (!active) return;
        setIsAdmin(allowed);
        if (allowed) loadStories();
      })
      .finally(() => {
        if (active) setCheckingAdmin(false);
      });

    return () => {
      active = false;
    };
  }, [user, isUserLoading, firestore, auth, loadStories]);

  const handleGoogleSignIn = async () => {
    setAuthError(null);
    setSigningIn(true);
    try {
      const provider = new GoogleAuthProvider();
      await signInWithPopup(auth, provider);
    } catch (err) {
      setAuthError(err instanceof Error ? err.message : 'Unable to sign in with Google.');
    } finally {
      setSigningIn(false);
    }
  };

  const handleEmailSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    if (!email.trim() || !password) {
      setAuthError('Please enter your administrator email and password.');
      return;
    }
    setSigningIn(true);
    try {
      await signInWithEmailAndPassword(auth, email.trim(), password);
      setPassword('');
    } catch {
      setAuthError('Invalid email or password. Please try again.');
    } finally {
      setSigningIn(false);
    }
  };

  const handleApprove = async (story: HerStory) => {
    setBusyId(story.storyId);
    try {
      await approveHerStory(firestore, auth, story.storyId, story.moderationNotes);
      toast({
        title: 'Story approved & published',
        description: `"${story.title}" is now live in The Story Circle.`,
      });
      await loadStories();
    } catch {
      toast({
        variant: 'destructive',
        title: 'Approval failed',
        description: 'Could not approve this story. Please verify your admin permissions.',
      });
    } finally {
      setBusyId(null);
    }
  };

  const handleConfirmReject = async () => {
    if (!rejectingStory) return;
    setBusyId(rejectingStory.storyId);
    try {
      await rejectHerStory(
        firestore,
        auth,
        rejectingStory.storyId,
        sanitizePlainText(rejectNotes, HERSTORY_LIMITS.MODERATION_NOTES_MAX)
      );
      toast({
        title: 'Story rejected',
        description: `"${rejectingStory.title}" has been moved to Rejected Stories.`,
      });
      setRejectingStory(null);
      setRejectNotes('');
      await loadStories();
    } catch {
      toast({
        variant: 'destructive',
        title: 'Could not reject story',
        description: 'Please verify your admin permissions and try again.',
      });
    } finally {
      setBusyId(null);
    }
  };

  const handleUnpublish = async (story: HerStory) => {
    setBusyId(story.storyId);
    try {
      await unpublishHerStory(firestore, auth, story.storyId);
      toast({
        title: 'Story unpublished',
        description: `"${story.title}" has been moved back to Pending Stories.`,
      });
      await loadStories();
    } catch {
      toast({
        variant: 'destructive',
        title: 'Could not unpublish story',
        description: 'Please try again.',
      });
    } finally {
      setBusyId(null);
    }
  };

  const openEditModal = (story: HerStory) => {
    setEditingStory(story);
    setEditTitle(story.title);
    setEditAuthor(story.authorName);
    setEditCategory(story.category);
    setEditContent(story.content);
    setEditNotes(story.moderationNotes);
  };

  const handleSaveEdit = async () => {
    if (!editingStory) return;
    const cleanTitle = sanitizePlainText(editTitle, HERSTORY_LIMITS.TITLE_MAX);
    const cleanAuthor = sanitizePlainText(editAuthor, HERSTORY_LIMITS.AUTHOR_MAX);
    const sanitizedHtml = sanitizeStoryHtml(editContent);
    const wordCount = countWords(sanitizedHtml);

    if (
      cleanTitle.length < HERSTORY_LIMITS.TITLE_MIN ||
      cleanAuthor.length < HERSTORY_LIMITS.AUTHOR_MIN ||
      wordCount < 1
    ) {
      toast({
        variant: 'destructive',
        title: 'Incomplete story fields',
        description: 'Title, author name, and story content are required.',
      });
      return;
    }

    setBusyId(editingStory.storyId);
    try {
      await updateHerStoryContent(firestore, auth, editingStory.storyId, {
        title: cleanTitle,
        authorName: cleanAuthor,
        category: editCategory,
        content: sanitizedHtml,
        excerpt: buildStoryExcerpt(sanitizedHtml, 190),
        wordCount,
        moderationNotes: sanitizePlainText(editNotes, HERSTORY_LIMITS.MODERATION_NOTES_MAX),
      });
      toast({ title: 'Story updated', description: 'Changes have been saved cleanly.' });
      setEditingStory(null);
      await loadStories();
    } catch {
      toast({
        variant: 'destructive',
        title: 'Update failed',
        description: 'Could not save changes. Please verify your permissions.',
      });
    } finally {
      setBusyId(null);
    }
  };

  const handleConfirmDelete = async () => {
    if (!deletingStory) return;
    setBusyId(deletingStory.storyId);
    try {
      const { imageCleanupWarning } = await deleteHerStoryAndImage(
        firestore,
        auth,
        deletingStory.storyId,
        deletingStory.imageStoragePath
      );
      toast({
        title: 'Story deleted',
        description:
          imageCleanupWarning ||
          `"${deletingStory.title}" and its associated image have been removed.`,
      });
      setDeletingStory(null);
      await loadStories();
    } catch {
      toast({
        variant: 'destructive',
        title: 'Delete failed',
        description: 'Could not delete this story.',
      });
    } finally {
      setBusyId(null);
    }
  };

  const filteredByCriteria = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const result = stories.filter((story) => {
      if (categoryFilter !== 'all' && story.category !== categoryFilter) return false;
      if (!q) return true;
      return (
        story.title.toLowerCase().includes(q) ||
        story.authorName.toLowerCase().includes(q) ||
        story.category.toLowerCase().includes(q)
      );
    });

    result.sort((a, b) => {
      const timeA = Date.parse(a.submittedAt || '') || 0;
      const timeB = Date.parse(b.submittedAt || '') || 0;
      return sortOrder === 'newest' ? timeB - timeA : timeA - timeB;
    });

    return result;
  }, [stories, searchQuery, categoryFilter, sortOrder]);

  const pendingStories = filteredByCriteria.filter((s) => s.status === 'pending');
  const approvedStories = filteredByCriteria.filter((s) => s.status === 'approved');
  const rejectedStories = filteredByCriteria.filter((s) => s.status === 'rejected');

  if (isUserLoading || checkingAdmin) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center bg-[#FAF6EE]">
        <Loader2 className="h-7 w-7 animate-spin text-primary" />
      </div>
    );
  }

  if (!user) {
    return (
      <section className="min-h-[70vh] bg-[#FAF6EE] py-16 px-4 flex items-center justify-center">
        <div className="w-full max-w-md rounded-2xl border border-[#E2D9CB] bg-white p-8 shadow-sm space-y-6">
          <div className="text-center space-y-2">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#EBF2EE] text-primary">
              <ShieldCheck className="h-6 w-6" />
            </div>
            <h1 className="font-headline text-2xl font-semibold text-[#1F2A24]">
              HerStory Admin Sign In
            </h1>
            <p className="text-sm text-[#5C6962]">
              Sign in with an authorized administrator account to review and moderate
              community stories.
            </p>
          </div>

          <Button
            type="button"
            variant="outline"
            onClick={handleGoogleSignIn}
            disabled={signingIn}
            className="w-full h-11 rounded-lg border-[#C8D8CE] bg-white hover:bg-[#EBF2EE] text-[#1F2A24] font-semibold"
          >
            Continue with Google
          </Button>

          <div className="relative text-center">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t border-[#EAE2D6]" />
            </div>
            <span className="relative bg-white px-3 text-xs text-[#6B756F]">
              or sign in with email
            </span>
          </div>

          <form onSubmit={handleEmailSignIn} className="space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="admin-email" className="text-xs font-semibold text-[#1F2A24]">
                Admin Email
              </Label>
              <Input
                id="admin-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                placeholder="name@example.com"
                className="h-10 rounded-lg border-[#DDD4C7]"
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="admin-password" className="text-xs font-semibold text-[#1F2A24]">
                Password
              </Label>
              <Input
                id="admin-password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="h-10 rounded-lg border-[#DDD4C7]"
              />
            </div>

            {authError && (
              <p role="alert" className="text-xs text-[#8E2A2A]">
                {authError}
              </p>
            )}

            <Button
              type="submit"
              disabled={signingIn}
              className="w-full h-11 rounded-lg bg-primary hover:bg-[#44795C] text-white font-semibold"
            >
              {signingIn ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
              Sign In
            </Button>
          </form>
        </div>
      </section>
    );
  }

  if (!isAdmin) {
    return (
      <section className="min-h-[65vh] bg-[#FAF6EE] py-16 px-4 flex items-center justify-center">
        <div className="w-full max-w-md rounded-2xl border border-[#E5C1C1] bg-white p-8 text-center shadow-sm space-y-4">
          <h1 className="font-headline text-2xl font-semibold text-[#1F2A24]">
            Admin Access Required
          </h1>
          <p className="text-sm text-[#5C6962] leading-relaxed">
            Your signed-in account ({user.email || 'unknown'}) does not have moderation
            access for HerStory.
          </p>
          <div className="flex justify-center gap-3 pt-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => signOut(auth)}
              className="rounded-lg border-[#DDD4C7]"
            >
              <LogOut className="mr-1.5 h-4 w-4" />
              Sign Out
            </Button>
            <Button asChild className="rounded-lg bg-primary hover:bg-[#44795C] text-white">
              <Link href="/herstory">Back to HerStory</Link>
            </Button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="min-h-[80vh] bg-[#FAF6EE] py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#E2D9CB] pb-6">
          <div>
            <Link
              href="/herstory"
              className="inline-flex items-center text-xs font-semibold text-primary hover:text-[#3A6850] mb-2"
            >
              <ArrowLeft className="mr-1 h-3.5 w-3.5" />
              Back to HerStory
            </Link>
            <h1 className="font-headline text-3xl font-semibold text-[#1F2A24]">
              HerStory Moderation Dashboard
            </h1>
            <p className="text-sm text-[#5C6962] mt-1">
              Review, approve, edit, unpublish, or remove community submissions.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={loadStories}
              disabled={loadingStories}
              className="h-9 rounded-lg border-[#C8D8CE] bg-white hover:bg-[#EBF2EE] text-[#284737] text-xs font-semibold"
            >
              <RefreshCw className={`mr-1.5 h-3.5 w-3.5 ${loadingStories ? 'animate-spin' : ''}`} />
              Refresh
            </Button>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => signOut(auth)}
              className="h-9 rounded-lg border-[#DDD4C7] bg-white text-xs font-semibold"
            >
              <LogOut className="mr-1.5 h-3.5 w-3.5" />
              Sign Out
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="rounded-xl border border-[#E5DDD0] bg-white p-5">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#6B756F]">
              Pending Review
            </p>
            <p className="mt-1 font-headline text-3xl font-semibold text-[#1F2A24] tabular-nums">
              {stories.filter((s) => s.status === 'pending').length}
            </p>
          </div>
          <div className="rounded-xl border border-[#E5DDD0] bg-white p-5">
            <p className="text-xs font-semibold uppercase tracking-widest text-primary">
              Published Stories
            </p>
            <p className="mt-1 font-headline text-3xl font-semibold text-[#1F2A24] tabular-nums">
              {stories.filter((s) => s.status === 'approved').length}
            </p>
          </div>
          <div className="rounded-xl border border-[#E5DDD0] bg-white p-5">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#7D4F2D]">
              Rejected Stories
            </p>
            <p className="mt-1 font-headline text-3xl font-semibold text-[#1F2A24] tabular-nums">
              {stories.filter((s) => s.status === 'rejected').length}
            </p>
          </div>
        </div>

        <div className="flex flex-col md:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6B756F]" />
            <Input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by title, author, or category..."
              className="h-10 rounded-lg border-[#DDD4C7] bg-white pl-9 text-sm"
            />
          </div>
          <Select value={categoryFilter} onValueChange={setCategoryFilter}>
            <SelectTrigger className="h-10 w-full md:w-56 rounded-lg border-[#DDD4C7] bg-white text-sm">
              <SelectValue placeholder="All Categories" />
            </SelectTrigger>
            <SelectContent className="bg-white border-[#DDD4C7]">
              <SelectItem value="all">All Categories</SelectItem>
              {HERSTORY_CATEGORIES.map((cat) => (
                <SelectItem key={cat} value={cat}>
                  {cat}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select
            value={sortOrder}
            onValueChange={(v) => setSortOrder(v as 'newest' | 'oldest')}
          >
            <SelectTrigger className="h-10 w-full md:w-44 rounded-lg border-[#DDD4C7] bg-white text-sm">
              <SelectValue />
            </SelectTrigger>
            <SelectContent className="bg-white border-[#DDD4C7]">
              <SelectItem value="newest">Newest First</SelectItem>
              <SelectItem value="oldest">Oldest First</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {loadError && (
          <div className="rounded-lg border border-[#E5C1C1] bg-[#FDF2F2] px-4 py-3 text-sm text-[#8E2A2A]">
            {loadError}
          </div>
        )}

        <Tabs defaultValue="pending" className="space-y-5">
          <TabsList className="bg-white border border-[#E5DDD0] p-1 rounded-xl">
            <TabsTrigger value="pending" className="rounded-lg px-4 text-xs sm:text-sm">
              Pending ({pendingStories.length})
            </TabsTrigger>
            <TabsTrigger value="approved" className="rounded-lg px-4 text-xs sm:text-sm">
              Published ({approvedStories.length})
            </TabsTrigger>
            <TabsTrigger value="rejected" className="rounded-lg px-4 text-xs sm:text-sm">
              Rejected ({rejectedStories.length})
            </TabsTrigger>
          </TabsList>

          {loadingStories ? (
            <div className="flex justify-center py-14">
              <Loader2 className="h-7 w-7 animate-spin text-primary" />
            </div>
          ) : (
            <>
              <TabsContent value="pending">
                <PendingStoryList
                  stories={pendingStories}
                  busyId={busyId}
                  onView={setViewingStory}
                  onApprove={handleApprove}
                  onReject={(s) => {
                    setRejectingStory(s);
                    setRejectNotes(s.moderationNotes || '');
                  }}
                  onDelete={setDeletingStory}
                />
              </TabsContent>

              <TabsContent value="approved">
                <PublishedStoryList
                  stories={approvedStories}
                  mode="approved"
                  busyId={busyId}
                  onView={setViewingStory}
                  onEdit={openEditModal}
                  onUnpublish={handleUnpublish}
                  onDelete={setDeletingStory}
                />
              </TabsContent>

              <TabsContent value="rejected">
                <PublishedStoryList
                  stories={rejectedStories}
                  mode="rejected"
                  busyId={busyId}
                  onView={setViewingStory}
                  onEdit={openEditModal}
                  onApprove={handleApprove}
                  onDelete={setDeletingStory}
                />
              </TabsContent>
            </>
          )}
        </Tabs>
      </div>

      <Dialog
        open={viewingStory !== null}
        onOpenChange={(open) => {
          if (!open) setViewingStory(null);
        }}
      >
        <DialogContent className="max-w-2xl max-h-[85vh] overflow-y-auto bg-white rounded-2xl">
          {viewingStory && (
            <>
              <DialogHeader>
                <p className="text-xs font-semibold uppercase tracking-widest text-primary">
                  {viewingStory.category} · {viewingStory.status}
                </p>
                <DialogTitle className="font-headline text-2xl text-[#1F2A24]">
                  {viewingStory.title}
                </DialogTitle>
                <DialogDescription className="text-xs text-[#6B756F]">
                  By {viewingStory.authorName} · Submitted{' '}
                  {formatStoryDate(viewingStory.submittedAt)}
                </DialogDescription>
              </DialogHeader>
              {isSafeHttpUrl(viewingStory.imageUrl) && (
                <div className="overflow-hidden rounded-xl border border-[#E5DDD0] bg-[#FAF6EE]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={viewingStory.imageUrl}
                    alt={`Cover for ${viewingStory.title}`}
                    className="w-full max-h-64 object-cover"
                  />
                </div>
              )}
              <div
                className="text-sm sm:text-base leading-relaxed text-[#28332D] [&_p]:my-3 [&_h2]:font-headline [&_h2]:text-xl [&_h2]:font-semibold [&_h2]:mt-5 [&_ul]:list-disc [&_ul]:pl-5 [&_ol]:list-decimal [&_ol]:pl-5"
                dangerouslySetInnerHTML={{
                  __html: sanitizeStoryHtml(viewingStory.content),
                }}
              />
            </>
          )}
        </DialogContent>
      </Dialog>

      <Dialog
        open={editingStory !== null}
        onOpenChange={(open) => {
          if (!open) setEditingStory(null);
        }}
      >
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto bg-white rounded-2xl">
          <DialogHeader>
            <DialogTitle className="font-headline text-2xl text-[#1F2A24]">
              Edit Story
            </DialogTitle>
            <DialogDescription className="text-xs text-[#6B756F]">
              All edited content is automatically sanitized before saving.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="space-y-1.5">
              <Label className="text-xs font-semibold">Title</Label>
              <Input
                value={editTitle}
                onChange={(e) => setEditTitle(e.target.value)}
                maxLength={HERSTORY_LIMITS.TITLE_MAX}
              />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <Label className="text-xs font-semibold">Author Name</Label>
                <Input
                  value={editAuthor}
                  onChange={(e) => setEditAuthor(e.target.value)}
                  maxLength={HERSTORY_LIMITS.AUTHOR_MAX}
                />
              </div>
              <div className="space-y-1.5">
                <Label className="text-xs font-semibold">Category</Label>
                <StoryCategorySelect value={editCategory} onValueChange={setEditCategory} />
              </div>
            </div>
            <div className="space-y-1.5">
              <Label className="text-xs font-semibold">Story HTML Content</Label>
              <Textarea
                value={editContent}
                onChange={(e) => setEditContent(e.target.value)}
                rows={8}
                className="font-mono text-xs"
              />
            </div>
            <div className="space-y-1.5">
              <Label className="text-xs font-semibold">Moderation Notes</Label>
              <Textarea
                value={editNotes}
                onChange={(e) => setEditNotes(e.target.value)}
                rows={2}
                placeholder="Internal review notes (not displayed publicly)"
              />
            </div>
          </div>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => setEditingStory(null)}>
              Cancel
            </Button>
            <Button
              type="button"
              onClick={handleSaveEdit}
              disabled={busyId !== null}
              className="bg-primary hover:bg-[#44795C] text-white"
            >
              Save Changes
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog
        open={rejectingStory !== null}
        onOpenChange={(open) => {
          if (!open) setRejectingStory(null);
        }}
      >
        <DialogContent className="max-w-md bg-white rounded-2xl">
          <DialogHeader>
            <DialogTitle className="font-headline text-xl text-[#1F2A24]">
              Reject Story
            </DialogTitle>
            <DialogDescription className="text-xs text-[#6B756F]">
              Optionally add internal moderation notes explaining why &ldquo;
              {rejectingStory?.title}&rdquo; was declined.
            </DialogDescription>
          </DialogHeader>
          <Textarea
            value={rejectNotes}
            onChange={(e) => setRejectNotes(e.target.value)}
            rows={3}
            placeholder="Optional moderation note..."
          />
          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => setRejectingStory(null)}>
              Cancel
            </Button>
            <Button
              type="button"
              onClick={handleConfirmReject}
              disabled={busyId !== null}
              className="bg-[#7D4F2D] hover:bg-[#663F23] text-white"
            >
              Reject Story
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <AlertDialog
        open={deletingStory !== null}
        onOpenChange={(open) => {
          if (!open) setDeletingStory(null);
        }}
      >
        <AlertDialogContent className="bg-white rounded-2xl">
          <AlertDialogHeader>
            <AlertDialogTitle className="font-headline text-xl text-[#1F2A24]">
              Delete this story permanently?
            </AlertDialogTitle>
            <AlertDialogDescription className="text-sm text-[#5C6962]">
              This will remove &ldquo;{deletingStory?.title}&rdquo; from Firestore and
              clean up its associated photograph if stored in Firebase Storage. This
              cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleConfirmDelete}
              className="bg-[#8E3232] hover:bg-[#752828] text-white"
            >
              Delete Permanently
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </section>
  );
}
