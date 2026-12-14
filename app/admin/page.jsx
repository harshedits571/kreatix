'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  Lock,
  LayoutDashboard,
  Image as ImageIcon,
  Layers,
  Sliders,
  Users,
  Settings as SettingsIcon,
  ExternalLink,
  LogOut,
  Trash2,
  Cloud,
  CheckCircle2,
  X,
  Plus,
  ShieldCheck,
  ArrowRight,
  Eye,
  EyeOff,
  AlertCircle,
  ArrowLeft,
  Sparkles,
  Award,
  Edit3,
  MessageSquare,
  HelpCircle,
  Calendar
} from 'lucide-react';
import { nextStore, INITIAL_DATA } from '@/lib/store';
import { isFirebaseOnline } from '@/lib/firebase';

export default function AdminPage() {
  const [mounted, setMounted] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [pin, setPin] = useState('');
  const [pinError, setPinError] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [activeTab, setActiveTab] = useState('overview');
  const [storeData, setStoreData] = useState(INITIAL_DATA);
  const [settingsForm, setSettingsForm] = useState(INITIAL_DATA.settings);
  const [toast, setToast] = useState(null);

  // Modals state
  const [showAddWork, setShowAddWork] = useState(false);
  const [showAddMarquee, setShowAddMarquee] = useState(false);
  const [showAddBA, setShowAddBA] = useState(false);
  const [editingBA, setEditingBA] = useState(null);
  const [showAddCaseStudy, setShowAddCaseStudy] = useState(false);
  const [editingCaseStudy, setEditingCaseStudy] = useState(null);
  const [showAddTestimonial, setShowAddTestimonial] = useState(false);
  const [editingTestimonial, setEditingTestimonial] = useState(null);
  const [showAddClient, setShowAddClient] = useState(false);
  const [editingClient, setEditingClient] = useState(null);
  const [showAddFaq, setShowAddFaq] = useState(false);
  const [editingFaq, setEditingFaq] = useState(null);
  const [showAddPlan, setShowAddPlan] = useState(false);
  const [editingPlan, setEditingPlan] = useState(null);
  const [meetInviteBooking, setMeetInviteBooking] = useState(null);
  const [meetLinkInput, setMeetLinkInput] = useState('');
  const [meetEmailMessage, setMeetEmailMessage] = useState('');
  const [sendingMeetInvite, setSendingMeetInvite] = useState(false);

  // Search filter states
  const [searchWorksQuery, setSearchWorksQuery] = useState('');
  const [searchCaseStudiesQuery, setSearchCaseStudiesQuery] = useState('');
  const [searchTestimonialsQuery, setSearchTestimonialsQuery] = useState('');
  const [searchLeadsQuery, setSearchLeadsQuery] = useState('');
  const [searchClientsQuery, setSearchClientsQuery] = useState('');
  const [searchFaqsQuery, setSearchFaqsQuery] = useState('');
  const [isSyncing, setIsSyncing] = useState(false);

  // Client, FAQ, Package Form States
  const [newClient, setNewClient] = useState({
    name: '',
    handle: '@',
    subs: '1M+ Subs',
    avatar: ''
  });

  const [newFaq, setNewFaq] = useState({
    question: '',
    answer: ''
  });

  const [newPlan, setNewPlan] = useState({
    title: '',
    badge: 'For Designers',
    badgeType: 'designer',
    price: '₹699',
    amount: 699,
    duration: '30 Minutes · 1:1 Call',
    description: '',
    tagline: ''
  });

  // Testimonial Form State
  const [newTestimonial, setNewTestimonial] = useState({
    author: '',
    channel: '',
    avatar: '',
    text: '',
    rating: 5
  });

  // Form States for creation
  const [newWork, setNewWork] = useState({
    title: '',
    creator: '',
    handle: '',
    category: 'IRL',
    views: '10M+ Views',
    image: '',
    avatar: '',
    description: ''
  });

  const [newMarquee, setNewMarquee] = useState({
    row: '1',
    title: '',
    img: ''
  });

  const [newBA, setNewBA] = useState({
    title: '',
    category: 'IRL',
    beforeImg: '',
    afterImg: ''
  });

  const [newCaseStudy, setNewCaseStudy] = useState({
    creator: '',
    subscribers: '1M Subscribers',
    niche: 'Documentaries',
    avatar: '',
    chatMessage1: '',
    chatMessage2: '',
    chatTime: '11:42 AM • WhatsApp',
    videos: [
      {
        id: 'v_init_' + Date.now(),
        title: '',
        thumbnail: '',
        views: '5.0M views',
        timeAgo: '3 months ago',
        duration: '18:30',
        badgeGreen: '+22.5% CTR Surge',
        badgeBlue: 'Rank #1 on Suggested'
      }
    ],
    videoTitle: '',
    videoViews: '5M views',
    videoTimeAgo: '3 months ago',
    videoThumbnail: '',
    videoDuration: '18:30',
    badgeGreen: '+22.5% CTR Surge',
    badgeBlue: 'Rank #1 on Suggested',
    articleTitle: '',
    articleDesc: '',
    articleImage: ''
  });

  useEffect(() => {
    setMounted(true);
    if (typeof window !== 'undefined') {
      if (sessionStorage.getItem('aryan_admin_auth') === 'true') {
        setIsAuthenticated(true);
      }
      try {
        const snap = nextStore.getSnapshot();
        if (snap) {
          setStoreData(snap);
          if (snap.settings) setSettingsForm(snap.settings);
        }
      } catch (e) { }
    }
    nextStore.syncFirestore().then(() => {
      try {
        const snap = nextStore.getSnapshot();
        if (snap) {
          setStoreData(snap);
          if (snap.settings) setSettingsForm(snap.settings);
        }
      } catch (e) { }
    });
  }, []);

  const showToastMsg = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3500);
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/admin/auth', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ pin: pin.trim() }),
      });
      const data = await res.json();
      if (res.ok && data.authenticated) {
        setIsAuthenticated(true);
        if (typeof window !== 'undefined') {
          sessionStorage.setItem('aryan_admin_auth', 'true');
        }
        showToastMsg("Welcome to Admin Dashboard! 👋");
      } else {
        setPinError(true);
        setPin('');
      }
    } catch {
      setPinError(true);
      setPin('');
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    if (typeof window !== 'undefined') {
      sessionStorage.removeItem('aryan_admin_auth');
    }
  };

  // Tab configurations
  const navTabs = [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard, count: null },
    { id: 'works', label: 'Our Works', icon: ImageIcon, count: storeData?.works?.length || 0 },
    { id: 'case-studies', label: 'Case Studies', icon: Award, count: storeData?.caseStudies?.length || 0 },
    { id: 'clients', label: 'Worked With Clients', icon: Users, count: storeData?.clients?.length || 0 },
    { id: 'packages', label: 'Mentorship Packages', icon: Sparkles, count: storeData?.strategyPlans?.length || 0 },
    { id: 'faqs', label: 'FAQs', icon: HelpCircle, count: storeData?.faqs?.length || 0 },
    { id: 'marquee', label: 'Thumbnail Stream', icon: Layers, count: (storeData?.marqueeRow1?.length || 0) + (storeData?.marqueeRow2?.length || 0) + (storeData?.marqueeRow3?.length || 0) },
    { id: 'before-after', label: 'Before & After', icon: Sliders, count: storeData?.beforeAfter?.length || 0 },
    { id: 'testimonials', label: 'Testimonials', icon: MessageSquare, count: storeData?.testimonials?.length || 0 },
    { id: 'leads', label: '1-on-1 Leads', icon: Calendar, count: storeData?.bookings?.length || 0 },
    { id: 'about-page', label: 'About Page', icon: Edit3, count: null },
    { id: 'settings', label: 'Settings', icon: SettingsIcon, count: null },
  ];

  const handleForceSync = async () => {
    setIsSyncing(true);
    try {
      await nextStore.syncFirestore();
      const snap = nextStore.getSnapshot();
      setStoreData(snap);
      setSettingsForm(snap.settings);
      showToastMsg("Data synchronized with Cloud! ☁️");
    } catch (e) {
      showToastMsg("Sync completed (local cache updated)");
    } finally {
      setTimeout(() => setIsSyncing(false), 600);
    }
  };

  // Filtered lists
  const displayedCaseStudies = (storeData?.caseStudies || []).filter(cs => {
    if (!searchCaseStudiesQuery.trim()) return true;
    const q = searchCaseStudiesQuery.toLowerCase();
    return (
      cs.creator?.toLowerCase().includes(q) ||
      cs.niche?.toLowerCase().includes(q) ||
      cs.videoTitle?.toLowerCase().includes(q) ||
      cs.articleTitle?.toLowerCase().includes(q)
    );
  });

  const displayedWorks = (storeData?.works || []).filter(w => {
    if (!searchWorksQuery.trim()) return true;
    const q = searchWorksQuery.toLowerCase();
    return (
      w.title?.toLowerCase().includes(q) ||
      w.creator?.toLowerCase().includes(q) ||
      w.category?.toLowerCase().includes(q) ||
      w.handle?.toLowerCase().includes(q)
    );
  });

  const displayedLeads = (storeData?.bookings || []).filter(b => {
    if (!searchLeadsQuery.trim()) return true;
    const q = searchLeadsQuery.toLowerCase();
    return (
      b.creatorName?.toLowerCase().includes(q) ||
      b.email?.toLowerCase().includes(q) ||
      b.planTitle?.toLowerCase().includes(q) ||
      b.topic?.toLowerCase().includes(q)
    );
  });

  const displayedClients = (storeData?.clients || []).filter(c => {
    if (!searchClientsQuery.trim()) return true;
    const q = searchClientsQuery.toLowerCase();
    return (
      c.name?.toLowerCase().includes(q) ||
      c.handle?.toLowerCase().includes(q) ||
      c.subs?.toLowerCase().includes(q)
    );
  });

  const displayedFaqs = (storeData?.faqs || []).filter(f => {
    if (!searchFaqsQuery.trim()) return true;
    const q = searchFaqsQuery.toLowerCase();
    return (
      f.question?.toLowerCase().includes(q) ||
      f.answer?.toLowerCase().includes(q)
    );
  });

  // Clients CRUD Handlers
  const handleCreateClient = async (e) => {
    e.preventDefault();
    await nextStore.addClient({
      name: newClient.name,
      handle: newClient.handle,
      subs: newClient.subs,
      avatar: newClient.avatar
    });
    setStoreData(nextStore.getSnapshot());
    setShowAddClient(false);
    setNewClient({ name: '', handle: '@', subs: '1M+ Subs', avatar: '' });
    showToastMsg("Client added to Worked With marquee! 🚀");
  };

  const handleUpdateClient = async (e) => {
    e.preventDefault();
    if (!editingClient) return;
    await nextStore.updateClient(editingClient.id, editingClient);
    setStoreData(nextStore.getSnapshot());
    setEditingClient(null);
    showToastMsg("Client updated successfully! ✨");
  };

  const handleDeleteClient = async (id) => {
    if (confirm("Remove this client from the Worked With marquee?")) {
      await nextStore.deleteClient(id);
      setStoreData(nextStore.getSnapshot());
      showToastMsg("Client removed!");
    }
  };

  // FAQs CRUD Handlers
  const handleCreateFaq = async (e) => {
    e.preventDefault();
    await nextStore.addFaq({
      question: newFaq.question,
      answer: newFaq.answer
    });
    setStoreData(nextStore.getSnapshot());
    setShowAddFaq(false);
    setNewFaq({ question: '', answer: '' });
    showToastMsg("FAQ item added! 💡");
  };

  const handleUpdateFaq = async (e) => {
    e.preventDefault();
    if (!editingFaq) return;
    await nextStore.updateFaq(editingFaq.id, editingFaq);
    setStoreData(nextStore.getSnapshot());
    setEditingFaq(null);
    showToastMsg("FAQ item updated! ✨");
  };

  const handleDeleteFaq = async (id) => {
    if (confirm("Are you sure you want to delete this FAQ?")) {
      await nextStore.deleteFaq(id);
      setStoreData(nextStore.getSnapshot());
      showToastMsg("FAQ deleted!");
    }
  };

  // Strategy Packages CRUD Handlers
  const handleCreatePlan = async (e) => {
    e.preventDefault();
    await nextStore.addStrategyPlan({
      title: newPlan.title,
      badge: newPlan.badge,
      badgeType: newPlan.badgeType || 'designer',
      price: newPlan.price,
      amount: parseInt(String(newPlan.price).replace(/[^0-9]/g, '')) || 999,
      duration: newPlan.duration,
      description: newPlan.description,
      tagline: newPlan.tagline
    });
    setStoreData(nextStore.getSnapshot());
    setShowAddPlan(false);
    setNewPlan({ title: '', badge: 'For Designers', badgeType: 'designer', price: '₹699', amount: 699, duration: '30 Minutes · 1:1 Call', description: '', tagline: '' });
    showToastMsg("Call package added! 💎");
  };

  const handleUpdatePlan = async (e) => {
    e.preventDefault();
    if (!editingPlan) return;
    await nextStore.updateStrategyPlan(editingPlan.id, editingPlan);
    setStoreData(nextStore.getSnapshot());
    setEditingPlan(null);
    showToastMsg("Call package updated! ✨");
  };

  const handleDeletePlan = async (id) => {
    if (confirm("Are you sure you want to delete this call package?")) {
      await nextStore.deleteStrategyPlan(id);
      setStoreData(nextStore.getSnapshot());
      showToastMsg("Package deleted!");
    }
  };

  // Case Studies CRUD Helpers & Handlers
  const startEditCaseStudy = (cs) => {
    const initialVideos = (cs.videos && cs.videos.length > 0)
      ? cs.videos.map(v => ({ ...v }))
      : [{
        id: 'v_' + Date.now(),
        title: cs.videoTitle || '',
        thumbnail: cs.videoThumbnail || '',
        views: cs.videoViews || '5.0M views',
        timeAgo: cs.videoTimeAgo || '3 months ago',
        duration: cs.videoDuration || '18:30',
        badgeGreen: cs.badgeGreen || '+22.5% CTR Surge',
        badgeBlue: cs.badgeBlue || 'Rank #1 on Suggested'
      }];
    setEditingCaseStudy({
      ...cs,
      videos: initialVideos
    });
  };

  const handleAddVideoToNew = () => {
    setNewCaseStudy(prev => ({
      ...prev,
      videos: [
        ...(prev.videos || []),
        {
          id: 'v_' + Date.now() + '_' + Math.random().toString(36).substring(2, 6),
          title: '',
          thumbnail: '',
          views: '5.0M views',
          timeAgo: '2 months ago',
          duration: '18:00',
          badgeGreen: '+24.5% CTR Surge',
          badgeBlue: 'Rank #1 on Suggested'
        }
      ]
    }));
  };

  const handleRemoveVideoFromNew = (index) => {
    setNewCaseStudy(prev => {
      const list = [...(prev.videos || [])];
      list.splice(index, 1);
      return { ...prev, videos: list };
    });
  };

  const handleVideoChangeInNew = (index, field, value) => {
    setNewCaseStudy(prev => {
      const list = [...(prev.videos || [])];
      list[index] = { ...list[index], [field]: value };
      return { ...prev, videos: list };
    });
  };

  const handleAddVideoToEdit = () => {
    setEditingCaseStudy(prev => ({
      ...prev,
      videos: [
        ...(prev.videos || []),
        {
          id: 'v_' + Date.now() + '_' + Math.random().toString(36).substring(2, 6),
          title: '',
          thumbnail: '',
          views: '5.0M views',
          timeAgo: '2 months ago',
          duration: '18:00',
          badgeGreen: '+24.5% CTR Surge',
          badgeBlue: 'Rank #1 on Suggested'
        }
      ]
    }));
  };

  const handleRemoveVideoFromEdit = (index) => {
    setEditingCaseStudy(prev => {
      const list = [...(prev.videos || [])];
      list.splice(index, 1);
      return { ...prev, videos: list };
    });
  };

  const handleVideoChangeInEdit = (index, field, value) => {
    setEditingCaseStudy(prev => {
      const list = [...(prev.videos || [])];
      list[index] = { ...list[index], [field]: value };
      return { ...prev, videos: list };
    });
  };

  const handleCreateCaseStudy = async (e) => {
    e.preventDefault();
    const videoList = (newCaseStudy.videos && newCaseStudy.videos.length > 0)
      ? newCaseStudy.videos
      : [{
        id: 'v_' + Date.now(),
        title: newCaseStudy.videoTitle || 'Untitled Video Packaging',
        thumbnail: newCaseStudy.videoThumbnail || 'https://images.unsplash.com/photo-1594909122845-11baa439b7bf?w=1200&auto=format&fit=crop&q=80',
        views: newCaseStudy.videoViews || '5.0M views',
        timeAgo: newCaseStudy.videoTimeAgo || '3 months ago',
        duration: newCaseStudy.videoDuration || '18:30',
        badgeGreen: newCaseStudy.badgeGreen || '+24.5% CTR Surge',
        badgeBlue: newCaseStudy.badgeBlue || 'Rank #1 on Suggested'
      }];

    const primaryVideo = videoList[0];

    const item = {
      creator: newCaseStudy.creator || 'Creator Name',
      subscribers: newCaseStudy.subscribers || '1M Subscribers',
      niche: newCaseStudy.niche || 'Documentaries',
      avatar: newCaseStudy.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
      chatMessage1: newCaseStudy.chatMessage1 || '',
      chatMessage2: newCaseStudy.chatMessage2 || '',
      chatTime: newCaseStudy.chatTime || '11:42 AM • WhatsApp',
      videoTitle: primaryVideo.title || '',
      videoViews: primaryVideo.views || '',
      videoTimeAgo: primaryVideo.timeAgo || '',
      videoThumbnail: primaryVideo.thumbnail || '',
      videoDuration: primaryVideo.duration || '',
      badgeGreen: primaryVideo.badgeGreen || '',
      badgeBlue: primaryVideo.badgeBlue || '',
      articleTitle: newCaseStudy.articleTitle || '',
      articleDesc: newCaseStudy.articleDesc || '',
      articleImage: newCaseStudy.articleImage || '',
      videos: videoList
    };

    await nextStore.addCaseStudy(item);
    setStoreData(nextStore.getSnapshot());
    setShowAddCaseStudy(false);
    setNewCaseStudy({
      creator: '',
      subscribers: '1M Subscribers',
      niche: 'Documentaries',
      avatar: '',
      chatMessage1: '',
      chatMessage2: '',
      chatTime: '11:42 AM • WhatsApp',
      videos: [{
        id: 'v_init_' + Date.now(),
        title: '',
        thumbnail: '',
        views: '5.0M views',
        timeAgo: '3 months ago',
        duration: '18:30',
        badgeGreen: '+22.5% CTR Surge',
        badgeBlue: 'Rank #1 on Suggested'
      }],
      videoTitle: '',
      videoViews: '5M views',
      videoTimeAgo: '3 months ago',
      videoThumbnail: '',
      videoDuration: '18:30',
      badgeGreen: '+22.5% CTR Surge',
      badgeBlue: 'Rank #1 on Suggested',
      articleTitle: '',
      articleDesc: '',
      articleImage: ''
    });
    showToastMsg(`Case study added with ${videoList.length} swipeable video(s)! 🎯`);
  };

  const handleUpdateCaseStudy = async (e) => {
    e.preventDefault();
    if (!editingCaseStudy) return;

    const videoList = (editingCaseStudy.videos && editingCaseStudy.videos.length > 0)
      ? editingCaseStudy.videos
      : [{
        id: 'v_' + Date.now(),
        title: editingCaseStudy.videoTitle || '',
        thumbnail: editingCaseStudy.videoThumbnail || '',
        views: editingCaseStudy.videoViews || '',
        timeAgo: editingCaseStudy.videoTimeAgo || '',
        duration: editingCaseStudy.videoDuration || '',
        badgeGreen: editingCaseStudy.badgeGreen || '',
        badgeBlue: editingCaseStudy.badgeBlue || ''
      }];

    const primaryVideo = videoList[0];

    await nextStore.updateCaseStudy(editingCaseStudy.id, {
      ...editingCaseStudy,
      videoTitle: primaryVideo.title || editingCaseStudy.videoTitle || '',
      videoThumbnail: primaryVideo.thumbnail || editingCaseStudy.videoThumbnail || '',
      videoViews: primaryVideo.views || editingCaseStudy.videoViews || '',
      videoTimeAgo: primaryVideo.timeAgo || editingCaseStudy.videoTimeAgo || '',
      videoDuration: primaryVideo.duration || editingCaseStudy.videoDuration || '',
      badgeGreen: primaryVideo.badgeGreen || editingCaseStudy.badgeGreen || '',
      badgeBlue: primaryVideo.badgeBlue || editingCaseStudy.badgeBlue || '',
      videos: videoList
    });
    setStoreData(nextStore.getSnapshot());
    setEditingCaseStudy(null);
    showToastMsg(`Case study updated successfully with ${videoList.length} swipeable video(s)! ✨`);
  };

  const handleDeleteCaseStudy = async (id) => {
    if (confirm("Are you sure you want to delete this case study?")) {
      await nextStore.deleteCaseStudy(id);
      setStoreData(nextStore.getSnapshot());
      showToastMsg("Case study deleted!");
    }
  };

  // Works CRUD
  const handleCreateWork = async (e) => {
    e.preventDefault();
    await nextStore.addWork(newWork);
    setStoreData(nextStore.getSnapshot());
    setShowAddWork(false);
    setNewWork({ title: '', creator: '', handle: '', category: 'Documentary', views: '10M+ Views', image: '', avatar: '', description: '' });
    showToastMsg("New thumbnail added to portfolio! 🎉");
  };

  const handleDeleteWork = async (id) => {
    if (confirm("Are you sure you want to delete this thumbnail?")) {
      await nextStore.deleteWork(id);
      setStoreData(nextStore.getSnapshot());
      showToastMsg("Thumbnail deleted!");
    }
  };

  // Marquee CRUD
  const handleCreateMarquee = async (e) => {
    e.preventDefault();
    const newItem = { id: "m_" + Date.now(), title: newMarquee.title, img: newMarquee.img };
    if (!nextStore.data.marqueeRow1) nextStore.data.marqueeRow1 = [];
    if (!nextStore.data.marqueeRow2) nextStore.data.marqueeRow2 = [];
    if (!nextStore.data.marqueeRow3) nextStore.data.marqueeRow3 = [];

    if (newMarquee.row === '1') {
      nextStore.data.marqueeRow1.push(newItem);
    } else if (newMarquee.row === '2') {
      nextStore.data.marqueeRow2.push(newItem);
    } else {
      nextStore.data.marqueeRow3.push(newItem);
    }
    await nextStore.saveMarqueeRows();
    setStoreData(nextStore.getSnapshot());
    setShowAddMarquee(false);
    setNewMarquee({ row: '1', title: '', img: '' });
    showToastMsg("Slide added to marquee stream!");
  };

  const handleDeleteMarquee = async (rowNum, idx) => {
    if (confirm("Remove slide from marquee?")) {
      if (rowNum === 1 && nextStore.data.marqueeRow1) nextStore.data.marqueeRow1.splice(idx, 1);
      else if (rowNum === 2 && nextStore.data.marqueeRow2) nextStore.data.marqueeRow2.splice(idx, 1);
      else if (rowNum === 3 && nextStore.data.marqueeRow3) nextStore.data.marqueeRow3.splice(idx, 1);
      await nextStore.saveMarqueeRows();
      setStoreData(nextStore.getSnapshot());
      showToastMsg("Slide removed!");
    }
  };

  // Before & After CRUD
  const handleCreateBA = async (e) => {
    e.preventDefault();
    await nextStore.addBeforeAfter(newBA);
    setStoreData(nextStore.getSnapshot());
    setShowAddBA(false);
    setNewBA({ title: '', category: 'Documentary', beforeImg: '', afterImg: '' });
    showToastMsg("New Before & After pair added! 🎨");
  };

  const handleDeleteBA = async (id) => {
    if (confirm("Delete this Before & After comparison?")) {
      await nextStore.deleteBeforeAfter(id);
      setStoreData(nextStore.getSnapshot());
      showToastMsg("Comparison deleted!");
    }
  };

  const handleUpdateBA = async (e) => {
    e.preventDefault();
    if (!editingBA) return;
    await nextStore.updateBeforeAfter(editingBA.id, editingBA);
    setStoreData(nextStore.getSnapshot());
    setEditingBA(null);
    showToastMsg("Before & After comparison updated! ✨");
  };

  // Testimonials CRUD
  const handleCreateTestimonial = async (e) => {
    e.preventDefault();
    await nextStore.addTestimonial(newTestimonial);
    setStoreData(nextStore.getSnapshot());
    setShowAddTestimonial(false);
    setNewTestimonial({ author: '', channel: '', avatar: '', text: '', rating: 5 });
    showToastMsg("New testimonial published! 🎉");
  };

  const handleUpdateTestimonial = async (e) => {
    e.preventDefault();
    if (!editingTestimonial) return;
    await nextStore.updateTestimonial(editingTestimonial.id, editingTestimonial);
    setStoreData(nextStore.getSnapshot());
    setEditingTestimonial(null);
    showToastMsg("Testimonial updated successfully! ✨");
  };

  const handleDeleteTestimonial = async (id) => {
    if (confirm("Delete this creator testimonial?")) {
      await nextStore.deleteTestimonial(id);
      setStoreData(nextStore.getSnapshot());
      showToastMsg("Testimonial deleted!");
    }
  };

  // Booking status change
  const handleBookingStatusChange = async (id, status) => {
    await nextStore.updateBookingStatus(id, status);
    setStoreData(nextStore.getSnapshot());
    showToastMsg(`Lead status updated to ${status}`);
  };

  const openMeetInviteModal = (booking) => {
    setMeetInviteBooking(booking);
    setMeetLinkInput(booking.meetLink || '');
    setMeetEmailMessage(
      `Thank you for booking your ${booking.planTitle || '1-on-1 Strategy Call'} with Kreatix! Your session is confirmed and I'm looking forward to helping you level up your thumbnails, packaging, and CTR strategy.\n\nPlease use the Google Meet link below to join our session on ${booking.preferredDate || 'your scheduled date'} at ${booking.preferredTime || 'your scheduled time'}.`
    );
  };

  const handleSendMeetInvite = async (e) => {
    e.preventDefault();
    if (!meetInviteBooking || !meetLinkInput.trim()) return;
    setSendingMeetInvite(true);
    try {
      const res = await fetch('/api/booking/send-meet-invite', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          creatorName: meetInviteBooking.creatorName,
          email: meetInviteBooking.email,
          planTitle: meetInviteBooking.planTitle,
          planDuration: meetInviteBooking.planDuration,
          preferredDate: meetInviteBooking.preferredDate,
          preferredTime: meetInviteBooking.preferredTime,
          meetLink: meetLinkInput.trim(),
          customMessage: meetEmailMessage,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.sent) {
        alert(data?.error || 'Failed to send Meet invite email. Check your Gmail App Password in .env.local.');
        setSendingMeetInvite(false);
        return;
      }

      await nextStore.updateBooking(meetInviteBooking.id, {
        meetLink: meetLinkInput.trim(),
        meetInviteSent: true,
        status: 'Scheduled',
      });
      setStoreData(nextStore.getSnapshot());
      const sentTo = meetInviteBooking.email;
      setMeetInviteBooking(null);
      setSendingMeetInvite(false);
      showToastMsg(`Meet invite sent to ${sentTo}! 📩`);
    } catch (err) {
      alert('Network error sending Meet invite.');
      setSendingMeetInvite(false);
    }
  };

  // Settings save
  const handleSaveSettings = async (e) => {
    e.preventDefault();
    await nextStore.updateSettings(settingsForm);
    setStoreData(nextStore.getSnapshot());
    showToastMsg("Settings saved successfully! ✨");
  };

  // Lock Screen Render
  if (!isAuthenticated) {
    return (
      <div className="admin-lock-screen">
        <div className="lock-mesh-bg">
          <div className="lock-glow-orb lock-orb-1" />
          <div className="lock-glow-orb lock-orb-2" />
        </div>

        <motion.div
          className="lock-box"
          initial={{ opacity: 0, y: 20 }}
          animate={{
            opacity: 1,
            y: 0,
            x: pinError ? [0, -10, 10, -8, 8, -4, 4, 0] : 0
          }}
          transition={{
            duration: 0.45,
            ease: [0.16, 1, 0.3, 1],
            x: { duration: 0.4 }
          }}
        >
          <div className="lock-badge-pill">
            <ShieldCheck size={14} color="#0066FF" />
            <span>Secure Admin Gateway</span>
          </div>

          <motion.div
            className="lock-logo-badge"
            style={{ overflow: 'hidden', padding: 0 }}
            whileHover={{ scale: 1.06, rotate: 5 }}
            transition={{ type: "spring", stiffness: 400, damping: 20 }}
          >
            <img src="/logo.png" alt="Kreatix" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          </motion.div>

          <h2 className="lock-title">Kreatix Studio CMS</h2>
          <p className="lock-desc">Enter your management passcode to access creator portfolio controls.</p>

          <form onSubmit={handleLogin} className="lock-form">
            <div className="lock-input-group">
              <div className="lock-input-label-row">
                <label htmlFor="admin-pin-input" className="lock-label">
                  Passcode / PIN
                </label>
              </div>

              <div className="lock-input-wrap">
                <input
                  id="admin-pin-input"
                  type={showPassword ? "text" : "password"}
                  className={`lock-input ${pinError ? 'input-error' : ''}`}
                  placeholder="Enter admin passcode"
                  value={pin}
                  onChange={(e) => { setPin(e.target.value); setPinError(false); }}
                  autoFocus
                />
                <button
                  type="button"
                  className="lock-eye-btn"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? "Hide PIN" : "Show PIN"}
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            {pinError && (
              <motion.div
                className="lock-error-msg"
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <AlertCircle size={15} />
                <span>Incorrect passcode. Please try again or use default.</span>
              </motion.div>
            )}

            <motion.button
              type="submit"
              className="lock-submit-btn"
              whileHover={{ scale: 1.015, y: -2 }}
              whileTap={{ scale: 0.98 }}
            >
              <span>Unlock Dashboard</span>
              <ArrowRight size={18} strokeWidth={2.5} />
            </motion.button>
          </form>

          <div className="lock-footer-row">
            <Link href="/" className="lock-back-link">
              <ArrowLeft size={14} />
              <span>Back to Live Portfolio</span>
            </Link>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="admin-layout">
      {/* Toast Notification */}
      {toast && (
        <div className="admin-toast-container">
          <div className="admin-toast">
            <CheckCircle2 size={18} color="#22C55E" />
            <span>{toast}</span>
          </div>
        </div>
      )}

      {/* 1. Mobile & Tablet Sticky Top App Bar (<= 1024px) */}
      <header className="admin-mobile-topbar">
        <div className="admin-mobile-brand">
          <div className="logo-badge" style={{ width: 30, height: 30, padding: 0, overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <img src="/logo.png" alt="Kreatix" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          </div>
          <span>KREATIX CMS</span>
          <span className="admin-badge-pill">Admin</span>
        </div>

        <div className="admin-mobile-actions">
          <Link href="/work" target="_blank" className="admin-mobile-icon-btn" title="View Work Page">
            <ExternalLink size={16} />
          </Link>
          <button
            type="button"
            className="admin-mobile-icon-btn"
            onClick={handleForceSync}
            title="Sync with Cloud"
          >
            <Cloud size={16} style={{ color: isSyncing ? '#50B1FF' : '#475569', animation: isSyncing ? 'spin 1s linear infinite' : 'none' }} />
          </button>
          <button
            type="button"
            className="admin-mobile-icon-btn"
            onClick={handleLogout}
            title="Lock Dashboard"
          >
            <LogOut size={16} />
          </button>
        </div>
      </header>

      {/* 2. Mobile & Tablet Dedicated Horizontal Tab Dock (<= 1024px) */}
      <nav className="admin-mobile-tabs-bar" aria-label="Admin Sections">
        {navTabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              className={`admin-mobile-tab-btn ${isActive ? 'active' : ''}`}
              onClick={() => setActiveTab(tab.id)}
            >
              <Icon size={14} />
              <span>{tab.label}</span>
              {tab.count !== null && (
                <span className="admin-nav-count">{tab.count}</span>
              )}
            </button>
          );
        })}
      </nav>

      {/* 3. Desktop Fixed Sidebar (> 1024px) */}
      <aside className="admin-sidebar">
        <div className="admin-brand">
          <div className="logo-badge" style={{ width: 34, height: 34, padding: 0, overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <img src="/logo.png" alt="Kreatix" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          </div>
          <div>
            <div>KREATIX CMS</div>
            <span className="admin-badge-pill">Creator Portal</span>
          </div>
        </div>

        <ul className="admin-nav">
          {navTabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <li
                key={tab.id}
                className={`admin-nav-item ${isActive ? 'active' : ''}`}
                onClick={() => setActiveTab(tab.id)}
              >
                <div className="admin-nav-item-left">
                  <Icon size={18} />
                  <span>{tab.label}</span>
                </div>
                {tab.count !== null && (
                  <span className="admin-nav-count">{tab.count}</span>
                )}
              </li>
            );
          })}
        </ul>

        <div className="admin-sidebar-footer">
          <Link href="/work" target="_blank" className="btn-sidebar-action btn-view-site">
            <ExternalLink size={15} />
            <span>View /work Page</span>
          </Link>
          <button type="button" className="btn-sidebar-action" onClick={handleLogout}>
            <LogOut size={15} />
            <span>Lock Dashboard</span>
          </button>
        </div>
      </aside>

      {/* 4. Main Content Area */}
      <main className="admin-main">

        {/* Top Header */}
        <div className="admin-header">
          <div className="admin-header-title">
            <h1>Content Management Portal</h1>
            <p>Live controls for Worked With Clients, Call Packages, FAQs, Client Case Studies, Thumbnail Portfolio, 3-Row Marquee stream, and Strategy Bookings.</p>
          </div>

          <div className="admin-header-actions">
            <div className={`sync-badge ${isFirebaseOnline ? '' : 'offline'}`}>
              <span style={{ width: 8, height: 8, background: isFirebaseOnline ? '#16A34A' : '#D97706', borderRadius: '50%', display: 'inline-block' }}></span>
              <span>{isFirebaseOnline ? "Firebase Connected" : "Local Storage Mode"}</span>
            </div>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={handleForceSync}
              style={{ padding: '8px 16px', fontSize: '0.86rem' }}
            >
              <Cloud size={16} style={{ animation: isSyncing ? 'spin 1s linear infinite' : 'none' }} />
              <span>{isSyncing ? "Syncing..." : "Cloud Sync"}</span>
            </button>
            <Link href="/work" target="_blank" className="btn btn-primary" style={{ padding: '8px 16px', fontSize: '0.86rem' }}>
              <ExternalLink size={15} />
              <span>Live /work</span>
            </Link>
          </div>
        </div>

        {/* ==========================================================================
           TAB 1: OVERVIEW & REAL-TIME STATS
           ========================================================================== */}
        {activeTab === 'overview' && (
          <div>
            {/* Interactive Stat Cards Grid */}
            <div className="admin-stats-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))' }}>

              {/* Stat: Clients */}
              <div className="admin-stat-card" onClick={() => setActiveTab('clients')} title="Click to view worked with clients">
                <div className="stat-card-left">
                  <h3>{storeData?.clients?.length || 0}</h3>
                  <span>Worked With Clients</span>
                </div>
                <div className="stat-card-icon-wrap stat-card-icon-blue">
                  <Users size={22} />
                </div>
              </div>

              {/* Stat: Case Studies */}
              <div className="admin-stat-card" onClick={() => setActiveTab('case-studies')} title="Click to view case studies">
                <div className="stat-card-left">
                  <h3>{storeData?.caseStudies?.length || 0}</h3>
                  <span>Client Case Studies</span>
                </div>
                <div className="stat-card-icon-wrap stat-card-icon-purple">
                  <Award size={22} />
                </div>
              </div>

              {/* Stat: Works */}
              <div className="admin-stat-card" onClick={() => setActiveTab('works')} title="Click to view portfolio works">
                <div className="stat-card-left">
                  <h3>{storeData?.works?.length || 0}</h3>
                  <span>Portfolio Works</span>
                </div>
                <div className="stat-card-icon-wrap stat-card-icon-emerald">
                  <ImageIcon size={22} />
                </div>
              </div>

              {/* Stat: Call Packages */}
              <div className="admin-stat-card" onClick={() => setActiveTab('packages')} title="Click to view call packages">
                <div className="stat-card-left">
                  <h3>{storeData?.strategyPlans?.length || 0}</h3>
                  <span>Mentorship Packages</span>
                </div>
                <div className="stat-card-icon-wrap stat-card-icon-amber">
                  <Sparkles size={22} />
                </div>
              </div>

              {/* Stat: FAQs */}
              <div className="admin-stat-card" onClick={() => setActiveTab('faqs')} title="Click to view FAQs">
                <div className="stat-card-left">
                  <h3>{storeData?.faqs?.length || 0}</h3>
                  <span>Frequently Asked Questions</span>
                </div>
                <div className="stat-card-icon-wrap stat-card-icon-emerald">
                  <HelpCircle size={22} />
                </div>
              </div>

              {/* Stat: Marquee */}
              <div className="admin-stat-card" onClick={() => setActiveTab('marquee')} title="Click to view marquee stream">
                <div className="stat-card-left">
                  <h3>{(storeData?.marqueeRow1?.length || 0) + (storeData?.marqueeRow2?.length || 0) + (storeData?.marqueeRow3?.length || 0)}</h3>
                  <span>Marquee Slides (3 Rows)</span>
                </div>
                <div className="stat-card-icon-wrap stat-card-icon-amber">
                  <Layers size={22} />
                </div>
              </div>

              {/* Stat: Leads */}
              <div className="admin-stat-card" onClick={() => setActiveTab('leads')} title="Click to view call inquiries">
                <div className="stat-card-left">
                  <h3>{storeData?.bookings?.length || 0}</h3>
                  <span>Strategy Call Leads</span>
                </div>
                <div className="stat-card-icon-wrap stat-card-icon-blue">
                  <Calendar size={22} />
                </div>
              </div>

              {/* Stat: Testimonials */}
              <div className="admin-stat-card" onClick={() => setActiveTab('testimonials')} title="Click to view client testimonials">
                <div className="stat-card-left">
                  <h3>{storeData?.testimonials?.length || 0}</h3>
                  <span>Client Testimonials</span>
                </div>
                <div className="stat-card-icon-wrap stat-card-icon-indigo">
                  <MessageSquare size={22} />
                </div>
              </div>

            </div>

            {/* Quick Actions Card */}
            <div className="admin-card">
              <div className="admin-card-header">
                <h2>Quick Creation & Actions</h2>
              </div>
              <p style={{ color: '#64748B', fontSize: '0.92rem', lineHeight: 1.6, marginBottom: 20 }}>
                Manage live portfolio thumbnails, creator feedback windows, client marquee logos, mentorship packages, and FAQs in real-time.
              </p>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 12 }}>
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() => setShowAddWork(true)}
                  style={{ justifyContent: 'center', padding: '12px 18px', fontSize: '0.88rem' }}
                >
                  <Plus size={16} />
                  <span>+ Add Portfolio Work</span>
                </button>

                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => setShowAddCaseStudy(true)}
                  style={{ justifyContent: 'center', padding: '12px 18px', fontSize: '0.88rem' }}
                >
                  <Award size={16} />
                  <span>+ New Case Study</span>
                </button>

                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => setShowAddClient(true)}
                  style={{ justifyContent: 'center', padding: '12px 18px', fontSize: '0.88rem' }}
                >
                  <Users size={16} />
                  <span>+ Add Client</span>
                </button>

                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => setShowAddPlan(true)}
                  style={{ justifyContent: 'center', padding: '12px 18px', fontSize: '0.88rem' }}
                >
                  <Sparkles size={16} />
                  <span>+ Add Package</span>
                </button>

                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => setShowAddFaq(true)}
                  style={{ justifyContent: 'center', padding: '12px 18px', fontSize: '0.88rem' }}
                >
                  <HelpCircle size={16} />
                  <span>+ Add FAQ</span>
                </button>

                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => setActiveTab('leads')}
                  style={{ justifyContent: 'center', padding: '12px 18px', fontSize: '0.88rem' }}
                >
                  <Calendar size={16} />
                  <span>Review Call Bookings</span>
                </button>
              </div>
            </div>

            {/* Live Packages Quick Preview */}
            <div className="admin-card">
              <div className="admin-card-header">
                <h2>Live Mentorship Packages ({storeData?.strategyPlans?.length || 0})</h2>
                <button type="button" className="btn btn-secondary" onClick={() => setActiveTab('packages')} style={{ padding: '6px 14px', fontSize: '0.82rem' }}>
                  <span>Manage Packages →</span>
                </button>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 16 }}>
                {(storeData?.strategyPlans || []).map((p) => (
                  <div key={p.id} style={{ background: '#F8FAFC', border: '1px solid #E2E8F0', borderRadius: 16, padding: 18 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                      <span style={{ fontSize: '0.74rem', fontWeight: 800, padding: '3px 10px', borderRadius: 9999, background: p.badgeType === 'creator' ? '#DCFCE7' : '#E0F2FE', color: p.badgeType === 'creator' ? '#16A34A' : '#0284C7' }}>
                        {p.badge}
                      </span>
                      <span style={{ fontSize: '0.78rem', color: '#64748B', fontWeight: 600 }}>{p.duration}</span>
                    </div>
                    <strong style={{ fontSize: '1.05rem', color: '#0F172A', display: 'block', marginBottom: 4 }}>{p.title}</strong>
                    <div style={{ fontSize: '1.4rem', fontWeight: 800, color: '#0F172A', marginBottom: 6 }}>{p.price}</div>
                    <p style={{ fontSize: '0.84rem', color: '#475569', lineHeight: 1.5, margin: 0 }}>{p.description}</p>
                  </div>
                ))}
              </div>
            </div>

          </div>
        )}

        {/* ==========================================================================
           TAB 2: WORKED WITH CLIENTS MARQUEE MANAGEMENT
           ========================================================================== */}
        {activeTab === 'clients' && (
          <div className="admin-card">
            <div className="admin-card-header">
              <div>
                <h2>Worked With Clients Marquee ({storeData?.clients?.length || 0})</h2>
                <p style={{ fontSize: '0.84rem', color: '#64748B', marginTop: 2 }}>
                  Controls the continuous &ldquo;WORKED WITH&rdquo; creator logo marquee displayed directly beneath the Hero on the home page.
                </p>
              </div>

              <div style={{ display: 'flex', gap: 10, alignItems: 'center', flexWrap: 'wrap' }}>
                <input
                  type="text"
                  className="admin-search-input"
                  placeholder="Search clients..."
                  value={searchClientsQuery}
                  onChange={(e) => setSearchClientsQuery(e.target.value)}
                  style={{ width: 220 }}
                />
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() => setShowAddClient(true)}
                  style={{ padding: '9px 18px', fontSize: '0.88rem' }}
                >
                  <Plus size={16} />
                  <span>+ Add Client</span>
                </button>
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 16 }}>
              {displayedClients.length === 0 ? (
                <div style={{ gridColumn: '1 / -1', textAlign: 'center', padding: 40, color: '#64748B', background: '#F8FAFC', borderRadius: 16 }}>
                  No clients found. Click &ldquo;+ Add Client&rdquo; above to add one.
                </div>
              ) : (
                displayedClients.map((client) => (
                  <div key={client.id} style={{ background: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: 16, padding: 18, display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 14, boxShadow: '0 2px 8px rgba(15, 23, 42, 0.04)' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                      <img
                        src={client.avatar}
                        alt={client.name}
                        style={{ width: 44, height: 44, borderRadius: '50%', objectFit: 'cover', border: '2px solid rgba(80, 177, 255, 0.3)' }}
                        onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80'; }}
                      />
                      <div>
                        <div style={{ fontWeight: 800, fontSize: '0.94rem', color: '#0F172A', display: 'flex', alignItems: 'center', gap: 5 }}>
                          {client.name}
                          <CheckCircle2 size={13} color="#50B1FF" />
                        </div>
                        <div style={{ fontSize: '0.78rem', color: '#64748B' }}>
                          {client.subs} • {client.handle}
                        </div>
                      </div>
                    </div>

                    <div style={{ display: 'flex', gap: 6 }}>
                      <button
                        type="button"
                        className="btn-table-action"
                        onClick={() => setEditingClient(client)}
                        title="Edit Client"
                      >
                        <Edit3 size={15} />
                      </button>
                      <button
                        type="button"
                        className="btn-table-action delete"
                        onClick={() => handleDeleteClient(client.id)}
                        title="Delete Client"
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {/* ==========================================================================
           TAB: CALL / MENTORSHIP PACKAGES MANAGEMENT
           ========================================================================== */}
        {activeTab === 'packages' && (
          <div className="admin-card">
            <div className="admin-card-header">
              <div>
                <h2>Mentorship & Call Packages ({storeData?.strategyPlans?.length || 0})</h2>
                <p style={{ fontSize: '0.84rem', color: '#64748B', marginTop: 2 }}>
                  Controls the 1-on-1 strategy call and mentorship packages displayed on the live landing page.
                </p>
              </div>

              <button
                type="button"
                className="btn btn-primary"
                onClick={() => setShowAddPlan(true)}
                style={{ padding: '9px 18px', fontSize: '0.88rem' }}
              >
                <Plus size={16} />
                <span>+ Add Package</span>
              </button>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))', gap: 20 }}>
              {(storeData?.strategyPlans || []).map((plan) => (
                <div key={plan.id} style={{ background: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: 20, padding: 24, display: 'flex', flexDirection: 'column', gap: 12, boxShadow: '0 4px 16px rgba(15, 23, 42, 0.04)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{
                      fontSize: '0.78rem',
                      fontWeight: 700,
                      padding: '4px 12px',
                      borderRadius: 9999,
                      background: plan.badgeType === 'creator' ? '#DCFCE7' : '#E0F2FE',
                      color: plan.badgeType === 'creator' ? '#16A34A' : '#0284C7'
                    }}>
                      {plan.badge}
                    </span>
                    <span style={{ fontSize: '0.82rem', color: '#64748B', fontWeight: 600 }}>{plan.duration}</span>
                  </div>

                  <h3 style={{ fontSize: '1.2rem', fontWeight: 800, color: '#0F172A', margin: '4px 0 0 0' }}>{plan.title}</h3>
                  <div style={{ fontSize: '1.8rem', fontWeight: 800, color: '#0F172A', lineHeight: 1 }}>{plan.price}</div>
                  <p style={{ fontSize: '0.88rem', color: '#475569', lineHeight: 1.55, margin: '6px 0 0 0', flex: 1 }}>
                    {plan.description}
                  </p>

                  <div style={{ borderTop: '1px solid #F1F5F9', paddingTop: 12, marginTop: 8, display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10 }}>
                    <span style={{ color: '#16A34A', fontSize: '0.82rem', fontWeight: 600 }}>{plan.tagline}</span>
                    <div style={{ display: 'flex', gap: 6 }}>
                      <button
                        type="button"
                        className="btn btn-secondary"
                        onClick={() => setEditingPlan(plan)}
                        style={{ padding: '6px 12px', fontSize: '0.82rem' }}
                      >
                        <Edit3 size={14} />
                        <span>Edit</span>
                      </button>
                      <button
                        type="button"
                        className="btn-table-action delete"
                        onClick={() => handleDeletePlan(plan.id)}
                        title="Delete Package"
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ==========================================================================
           TAB: FAQS MANAGEMENT
           ========================================================================== */}
        {activeTab === 'faqs' && (
          <div className="admin-card">
            <div className="admin-card-header">
              <div>
                <h2>Frequently Asked Questions ({storeData?.faqs?.length || 0})</h2>
                <p style={{ fontSize: '0.84rem', color: '#64748B', marginTop: 2 }}>
                  Add, update, or remove accordion questions displayed on the landing page FAQ section.
                </p>
              </div>

              <div style={{ display: 'flex', gap: 10, alignItems: 'center', flexWrap: 'wrap' }}>
                <input
                  type="text"
                  className="admin-search-input"
                  placeholder="Search FAQs..."
                  value={searchFaqsQuery}
                  onChange={(e) => setSearchFaqsQuery(e.target.value)}
                  style={{ width: 220 }}
                />
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() => setShowAddFaq(true)}
                  style={{ padding: '9px 18px', fontSize: '0.88rem' }}
                >
                  <Plus size={16} />
                  <span>+ Add FAQ</span>
                </button>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {displayedFaqs.length === 0 ? (
                <div style={{ textAlign: 'center', padding: 40, color: '#64748B', background: '#F8FAFC', borderRadius: 16 }}>
                  No FAQs found. Click &ldquo;+ Add FAQ&rdquo; above to create one.
                </div>
              ) : (
                displayedFaqs.map((faq, idx) => (
                  <div key={faq.id || idx} style={{ background: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: 16, padding: '18px 20px', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 16, boxShadow: '0 2px 8px rgba(15, 23, 42, 0.03)' }}>
                    <div style={{ flex: 1 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
                        <span style={{ fontSize: '0.72rem', fontWeight: 800, color: '#50B1FF', background: '#EBF5FF', padding: '2px 8px', borderRadius: 999 }}>
                          Q{idx + 1}
                        </span>
                        <strong style={{ fontSize: '0.98rem', color: '#0F172A' }}>{faq.question}</strong>
                      </div>
                      <p style={{ fontSize: '0.88rem', color: '#475569', lineHeight: 1.6, margin: 0 }}>
                        {faq.answer}
                      </p>
                    </div>

                    <div style={{ display: 'flex', gap: 6, flexShrink: 0 }}>
                      <button
                        type="button"
                        className="btn-table-action"
                        onClick={() => setEditingFaq(faq)}
                        title="Edit FAQ"
                      >
                        <Edit3 size={15} />
                      </button>
                      <button
                        type="button"
                        className="btn-table-action delete"
                        onClick={() => handleDeleteFaq(faq.id)}
                        title="Delete FAQ"
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {/* ==========================================================================
           TAB 3: CASE STUDIES MANAGEMENT
           ========================================================================== */}
        {activeTab === 'case-studies' && (
          <div className="admin-card">
            <div className="admin-card-header">
              <div>
                <h2>Client Case Studies & Proof ({storeData?.caseStudies?.length || 0})</h2>
                <p style={{ fontSize: '0.84rem', color: '#64748B', marginTop: 2 }}>
                  Manage client testimonials, WhatsApp proof messages, and video showcase cards displayed in the case studies section.
                </p>
              </div>

              <div style={{ display: 'flex', gap: 10, alignItems: 'center', flexWrap: 'wrap' }}>
                <input
                  type="text"
                  className="admin-search-input"
                  placeholder="Search case studies..."
                  value={searchCaseStudiesQuery}
                  onChange={(e) => setSearchCaseStudiesQuery(e.target.value)}
                  style={{ width: 220 }}
                />
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() => setShowAddCaseStudy(true)}
                  style={{ padding: '9px 18px', fontSize: '0.88rem' }}
                >
                  <Plus size={16} />
                  <span>+ Add Case Study</span>
                </button>
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(360px, 1fr))', gap: 20 }}>
              {displayedCaseStudies.length === 0 ? (
                <div style={{ gridColumn: '1 / -1', textAlign: 'center', padding: 40, color: '#64748B', background: '#F8FAFC', borderRadius: 16 }}>
                  No case studies found. Click &ldquo;+ Add Case Study&rdquo; above to create one.
                </div>
              ) : (
                displayedCaseStudies.map((cs) => (
                  <div key={cs.id} style={{ background: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: 18, overflow: 'hidden', padding: 18, display: 'flex', flexDirection: 'column', gap: 14, boxShadow: '0 4px 14px rgba(15, 23, 42, 0.04)' }}>

                    {/* Creator Header */}
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                        <img src={cs.avatar} alt={cs.creator} style={{ width: 38, height: 38, borderRadius: '50%', objectFit: 'cover', border: '1.5px solid #10B981' }} />
                        <div>
                          <div style={{ fontWeight: 800, fontSize: '0.96rem', color: '#0F172A' }}>{cs.creator}</div>
                          <div style={{ fontSize: '0.78rem', color: '#64748B', fontWeight: 600 }}>{cs.subscribers} • {cs.niche}</div>
                        </div>
                      </div>
                      <span style={{ fontSize: '0.72rem', color: '#94A3B8', fontWeight: 600 }}>{cs.chatTime}</span>
                    </div>

                    {/* Chat Bubble Message */}
                    <div style={{ background: '#F1F5F9', borderRadius: 14, padding: 14, position: 'relative' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 6, color: '#0F172A', fontWeight: 700, fontSize: '0.8rem' }}>
                        <MessageSquare size={14} color="#10B981" />
                        <span>Client Quote / WhatsApp Feedback:</span>
                      </div>
                      <p style={{ fontSize: '0.84rem', color: '#334155', fontStyle: 'italic', lineHeight: 1.5, margin: 0 }}>
                        &ldquo;{cs.chatMessage1}&rdquo;
                      </p>
                      {cs.chatMessage2 && (
                        <p style={{ fontSize: '0.82rem', color: '#475569', fontStyle: 'italic', lineHeight: 1.45, marginTop: 8, marginBottom: 0 }}>
                          &ldquo;{cs.chatMessage2}&rdquo;
                        </p>
                      )}
                    </div>

                    {/* Showcase Card Preview: Video or Article */}
                    {(cs.videos && cs.videos.length > 0) || cs.videoTitle ? (
                      <div style={{ background: '#F8FAFC', border: '1px solid #E2E8F0', borderRadius: 12, overflow: 'hidden', padding: 10 }}>
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8, paddingBottom: 6, borderBottom: '1px solid #F1F5F9' }}>
                          <span style={{ fontSize: '0.72rem', fontWeight: 800, color: '#2563EB', background: '#EFF6FF', padding: '2px 8px', borderRadius: 9999 }}>
                            📹 {(cs.videos && cs.videos.length) ? `${cs.videos.length} Swipeable Video(s)` : '1 Video'}
                          </span>
                          <span style={{ fontSize: '0.7rem', color: '#64748B' }}>
                            Vertical Carousel
                          </span>
                        </div>
                        <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                          <div style={{ width: 90, aspectRatio: '16/9', borderRadius: 8, overflow: 'hidden', background: '#0F172A', flexShrink: 0, position: 'relative' }}>
                            {(cs.videos?.[0]?.thumbnail || cs.videoThumbnail) ? (
                              <img src={cs.videos?.[0]?.thumbnail || cs.videoThumbnail} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                            ) : null}
                            {(cs.videos?.[0]?.duration || cs.videoDuration) && (
                              <span style={{ position: 'absolute', bottom: 3, right: 3, background: 'rgba(0,0,0,0.8)', color: '#fff', fontSize: '0.65rem', fontWeight: 700, padding: '1px 4px', borderRadius: 3 }}>
                                {cs.videos?.[0]?.duration || cs.videoDuration}
                              </span>
                            )}
                          </div>
                          <div style={{ flex: 1, minWidth: 0 }}>
                            <div style={{ fontSize: '0.82rem', fontWeight: 700, color: '#0F172A', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                              {cs.videos?.[0]?.title || cs.videoTitle}
                            </div>
                            <div style={{ fontSize: '0.74rem', color: '#64748B', marginTop: 2 }}>
                              {cs.videos?.[0]?.views || cs.videoViews} • {cs.videos?.[0]?.timeAgo || cs.videoTimeAgo}
                            </div>
                            <div style={{ display: 'flex', gap: 6, marginTop: 4, flexWrap: 'wrap' }}>
                              {(cs.videos?.[0]?.badgeGreen || cs.badgeGreen) && <span style={{ background: '#DCFCE7', color: '#16A34A', fontSize: '0.68rem', fontWeight: 800, padding: '2px 6px', borderRadius: 4 }}>{cs.videos?.[0]?.badgeGreen || cs.badgeGreen}</span>}
                              {(cs.videos?.[0]?.badgeBlue || cs.badgeBlue) && <span style={{ background: '#E0F2FE', color: '#0284C7', fontSize: '0.68rem', fontWeight: 800, padding: '2px 6px', borderRadius: 4 }}>{cs.videos?.[0]?.badgeBlue || cs.badgeBlue}</span>}
                            </div>
                          </div>
                        </div>
                      </div>
                    ) : cs.articleTitle ? (
                      <div style={{ background: '#F8FAFC', border: '1px solid #E2E8F0', borderRadius: 12, padding: 12 }}>
                        <div style={{ fontSize: '0.86rem', fontWeight: 800, color: '#0F172A', marginBottom: 4 }}>
                          {cs.articleTitle}
                        </div>
                        <p style={{ fontSize: '0.78rem', color: '#64748B', margin: 0, lineHeight: 1.45 }}>
                          {cs.articleDesc}
                        </p>
                      </div>
                    ) : null}

                    {/* Actions */}
                    <div style={{ display: 'flex', gap: 10, marginTop: 'auto', paddingTop: 8, borderTop: '1px solid #F1F5F9' }}>
                      <button
                        type="button"
                        className="btn btn-secondary"
                        onClick={() => startEditCaseStudy(cs)}
                        style={{ flex: 1, justifyContent: 'center', padding: '8px 12px', fontSize: '0.84rem' }}
                      >
                        <Edit3 size={15} />
                        <span>Edit Case Study</span>
                      </button>
                      <button
                        type="button"
                        className="btn-table-action delete"
                        onClick={() => handleDeleteCaseStudy(cs.id)}
                        title="Delete Case Study"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>

                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {/* ==========================================================================
           TAB 4: PORTFOLIO WORKS MANAGEMENT
           ========================================================================== */}
        {activeTab === 'works' && (
          <div className="admin-card">
            <div className="admin-card-header">
              <div>
                <h2>Portfolio Collection ({storeData?.works?.length || 0})</h2>
                <p style={{ fontSize: '0.84rem', color: '#64748B', marginTop: 2 }}>Manage thumbnails displayed in the selected portfolio section.</p>
              </div>

              <div style={{ display: 'flex', gap: 10, alignItems: 'center', flexWrap: 'wrap' }}>
                <input
                  type="text"
                  className="admin-search-input"
                  placeholder="Search by title, creator, category..."
                  value={searchWorksQuery}
                  onChange={(e) => setSearchWorksQuery(e.target.value)}
                  style={{ width: 240 }}
                />
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() => setShowAddWork(true)}
                  style={{ padding: '9px 18px', fontSize: '0.88rem' }}
                >
                  <Plus size={16} />
                  <span>Add New Work</span>
                </button>
              </div>
            </div>

            <div className="admin-table-container">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Thumbnail</th>
                    <th>Title</th>
                    <th>Creator / Channel</th>
                    <th>Category</th>
                    <th>Views Metric</th>
                    <th style={{ textAlign: 'right' }}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {displayedWorks.length === 0 ? (
                    <tr>
                      <td colSpan="6" style={{ textAlign: 'center', padding: 36, color: '#64748B' }}>
                        No thumbnails found matching your search.
                      </td>
                    </tr>
                  ) : (
                    displayedWorks.map(w => (
                      <tr key={w.id}>
                        <td style={{ width: 100 }}>
                          <img src={w.image} alt={w.title} className="table-thumb-preview" />
                        </td>
                        <td>
                          <strong style={{ color: '#0F172A', display: 'block', maxWidth: 260 }}>{w.title}</strong>
                        </td>
                        <td>
                          <div className="table-creator-cell">
                            <img
                              src={w.avatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80'}
                              className="table-creator-avatar"
                              alt={w.creator}
                            />
                            <div>
                              <div style={{ fontWeight: 700 }}>{w.creator}</div>
                              <small style={{ color: '#50B1FF', fontWeight: 600 }}>{w.handle}</small>
                            </div>
                          </div>
                        </td>
                        <td>
                          <span className="status-pill status-new">{w.category}</span>
                        </td>
                        <td>
                          <strong style={{ color: '#16A34A' }}>{w.views}</strong>
                        </td>
                        <td style={{ textAlign: 'right' }}>
                          <button
                            type="button"
                            className="btn-table-action delete"
                            onClick={() => handleDeleteWork(w.id)}
                            title="Delete work"
                          >
                            <Trash2 size={16} />
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* ==========================================================================
           TAB 5: THUMBNAIL STREAM MARQUEE
           ========================================================================== */}
        {activeTab === 'marquee' && (
          <div className="admin-card">
            <div className="admin-card-header">
              <div>
                <h2>Infinite Thumbnail Stream Rows</h2>
                <p style={{ fontSize: '0.84rem', color: '#64748B', marginTop: 2 }}>Dual-sliding animated showcase rows on the homepage.</p>
              </div>

              <button
                type="button"
                className="btn btn-primary"
                onClick={() => setShowAddMarquee(true)}
                style={{ padding: '9px 18px', fontSize: '0.88rem' }}
              >
                <Plus size={16} />
                <span>Add Slide</span>
              </button>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 20 }}>

              {/* Row 1 */}
              <div>
                <h3 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: 12, color: '#0284C7', display: 'flex', alignItems: 'center', gap: 6 }}>
                  <span>Row 1 (Right to Left)</span>
                  <span className="admin-nav-count">{storeData?.marqueeRow1?.length || 0}</span>
                </h3>

                <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                  {(storeData?.marqueeRow1 || []).map((item, idx) => (
                    <div key={`m1-${item.id}-${idx}`} style={{ background: '#F8FAFC', border: '1px solid #E2E8F0', borderRadius: 12, padding: 10, display: 'flex', alignItems: 'center', gap: 12 }}>
                      <img src={item.img} style={{ width: 72, aspectRatio: '16/9', objectFit: 'cover', borderRadius: 8 }} alt="" />
                      <div style={{ flex: 1, fontWeight: 700, fontSize: '0.88rem', color: '#0F172A', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                        {item.title}
                      </div>
                      <button
                        type="button"
                        className="btn-table-action delete"
                        onClick={() => handleDeleteMarquee(1, idx)}
                        title="Remove slide"
                      >
                        <X size={16} />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Row 2 */}
              <div>
                <h3 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: 12, color: '#9333EA', display: 'flex', alignItems: 'center', gap: 6 }}>
                  <span>Row 2 (Left to Right)</span>
                  <span className="admin-nav-count">{storeData?.marqueeRow2?.length || 0}</span>
                </h3>

                <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                  {(storeData?.marqueeRow2 || []).map((item, idx) => (
                    <div key={`m2-${item.id}-${idx}`} style={{ background: '#F8FAFC', border: '1px solid #E2E8F0', borderRadius: 12, padding: 10, display: 'flex', alignItems: 'center', gap: 12 }}>
                      <img src={item.img} style={{ width: 72, aspectRatio: '16/9', objectFit: 'cover', borderRadius: 8 }} alt="" />
                      <div style={{ flex: 1, fontWeight: 700, fontSize: '0.88rem', color: '#0F172A', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                        {item.title}
                      </div>
                      <button
                        type="button"
                        className="btn-table-action delete"
                        onClick={() => handleDeleteMarquee(2, idx)}
                        title="Remove slide"
                      >
                        <X size={16} />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Row 3 */}
              <div>
                <h3 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: 12, color: '#16A34A', display: 'flex', alignItems: 'center', gap: 6 }}>
                  <span>Row 3 (Right to Left)</span>
                  <span className="admin-nav-count">{storeData?.marqueeRow3?.length || 0}</span>
                </h3>

                <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                  {(storeData?.marqueeRow3 || []).map((item, idx) => (
                    <div key={`m3-${item.id}-${idx}`} style={{ background: '#F8FAFC', border: '1px solid #E2E8F0', borderRadius: 12, padding: 10, display: 'flex', alignItems: 'center', gap: 12 }}>
                      <img src={item.img} style={{ width: 72, aspectRatio: '16/9', objectFit: 'cover', borderRadius: 8 }} alt="" />
                      <div style={{ flex: 1, fontWeight: 700, fontSize: '0.88rem', color: '#0F172A', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                        {item.title}
                      </div>
                      <button
                        type="button"
                        className="btn-table-action delete"
                        onClick={() => handleDeleteMarquee(3, idx)}
                        title="Remove slide"
                      >
                        <X size={16} />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          </div>
        )}

        {/* ==========================================================================
           TAB 6: BEFORE & AFTER COMPARISONS
           ========================================================================== */}
        {activeTab === 'before-after' && (
          <div className="admin-card">
            <div className="admin-card-header">
              <div>
                <h2>Before & After Comparisons ({storeData?.beforeAfter?.length || 0})</h2>
                <p style={{ fontSize: '0.84rem', color: '#64748B', marginTop: 2 }}>Interactive sketch-to-final comparison slider cards.</p>
              </div>

              <button
                type="button"
                className="btn btn-primary"
                onClick={() => setShowAddBA(true)}
                style={{ padding: '9px 18px', fontSize: '0.88rem' }}
              >
                <Plus size={16} />
                <span>Add Comparison Pair</span>
              </button>
            </div>

            <div className="admin-table-container">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Project Title & Niche</th>
                    <th>Concept Wireframe (Before)</th>
                    <th>Final 4K Artwork (After)</th>
                    <th style={{ textAlign: 'right' }}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {(storeData?.beforeAfter || []).map(ba => (
                    <tr key={ba.id}>
                      <td>
                        <strong style={{ color: '#0F172A', display: 'block' }}>{ba.title}</strong>
                        <span className="status-pill status-new" style={{ marginTop: 4 }}>{ba.category || 'Documentary'}</span>
                      </td>
                      <td>
                        <img src={ba.beforeImg} style={{ width: 90, aspectRatio: '16/9', objectFit: 'cover', borderRadius: 8, border: '1.5px dashed #CBD5E1' }} alt="Concept" />
                      </td>
                      <td>
                        <img src={ba.afterImg} style={{ width: 90, aspectRatio: '16/9', objectFit: 'cover', borderRadius: 8, border: '1.5px solid #50B1FF' }} alt="Final" />
                      </td>
                      <td style={{ textAlign: 'right' }}>
                        <div style={{ display: 'flex', gap: 6, justifyContent: 'flex-end' }}>
                          <button
                            type="button"
                            className="btn-table-action"
                            onClick={() => setEditingBA({ ...ba })}
                            title="Edit comparison"
                          >
                            <Edit3 size={15} />
                          </button>
                          <button
                            type="button"
                            className="btn-table-action delete"
                            onClick={() => handleDeleteBA(ba.id)}
                            title="Delete comparison"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* ==========================================================================
           TAB 7: 1-ON-1 STRATEGY CALL LEADS & PLANS
           ========================================================================== */}
        {activeTab === 'leads' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>

            {/* Strategy Plans Management Card */}
            <div className="admin-card">
              <div className="admin-card-header">
                <div>
                  <h2>Strategy Call Pricing Packages</h2>
                  <p style={{ fontSize: '0.84rem', color: '#64748B', marginTop: 2 }}>Edit pricing, duration, and taglines displayed on public booking cards.</p>
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
                {(storeData.strategyPlans || []).map((plan) => (
                  <div key={plan.id} style={{ background: '#F8FAFC', border: '1px solid #E2E8F0', borderRadius: 16, padding: 18 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                      <strong style={{ color: '#0F172A', fontSize: '1.02rem' }}>{plan.title}</strong>
                      <span style={{ fontSize: '0.74rem', fontWeight: 800, padding: '3px 8px', borderRadius: 9999, background: '#EBF3FF', color: '#50B1FF' }}>
                        {plan.badge}
                      </span>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginBottom: 10 }}>
                      <div>
                        <label style={{ display: 'block', fontSize: '0.72rem', fontWeight: 700, color: '#64748B', marginBottom: 4 }}>Price</label>
                        <input
                          type="text"
                          className="admin-input"
                          style={{ padding: '6px 10px', fontSize: '0.86rem' }}
                          value={plan.price}
                          onChange={async (e) => {
                            const newPrice = e.target.value;
                            await nextStore.updateStrategyPlan(plan.id, { price: newPrice });
                            setStoreData(nextStore.getSnapshot());
                          }}
                        />
                      </div>
                      <div>
                        <label style={{ display: 'block', fontSize: '0.72rem', fontWeight: 700, color: '#64748B', marginBottom: 4 }}>Duration</label>
                        <input
                          type="text"
                          className="admin-input"
                          style={{ padding: '6px 10px', fontSize: '0.86rem' }}
                          value={plan.duration}
                          onChange={async (e) => {
                            const newDur = e.target.value;
                            await nextStore.updateStrategyPlan(plan.id, { duration: newDur });
                            setStoreData(nextStore.getSnapshot());
                          }}
                        />
                      </div>
                    </div>

                    <div>
                      <label style={{ display: 'block', fontSize: '0.72rem', fontWeight: 700, color: '#64748B', marginBottom: 4 }}>Tagline</label>
                      <input
                        type="text"
                        className="admin-input"
                        style={{ padding: '6px 10px', fontSize: '0.82rem' }}
                        value={plan.tagline}
                        onChange={async (e) => {
                          const newTagline = e.target.value;
                          await nextStore.updateStrategyPlan(plan.id, { tagline: newTagline });
                          setStoreData(nextStore.getSnapshot());
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Bookings Inquiries Table */}
            <div className="admin-card">
              <div className="admin-card-header">
                <div>
                  <h2>Call Inquiries & Confirmed Sessions ({storeData?.bookings?.length || 0})</h2>
                  <p style={{ fontSize: '0.84rem', color: '#64748B', marginTop: 2 }}>Submissions from creators reserving strategy calls.</p>
                </div>

                <input
                  type="text"
                  className="admin-search-input"
                  placeholder="Filter inquiries..."
                  value={searchLeadsQuery}
                  onChange={(e) => setSearchLeadsQuery(e.target.value)}
                  style={{ width: 220 }}
                />
              </div>

              <div className="admin-table-container">
                <table className="admin-table">
                  <thead>
                    <tr>
                      <th>Creator & Email</th>
                      <th>Plan & Fee</th>
                      <th>Channel</th>
                      <th>Topic / Goal</th>
                      <th>Scheduled Slot</th>
                      <th>Meet Invite</th>
                      <th>Lead Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {displayedLeads.length === 0 ? (
                      <tr>
                        <td colSpan="7" style={{ textAlign: 'center', color: '#64748B', padding: 36 }}>
                          No call inquiries logged yet. Test bookings submitted on the live site will appear here in real-time.
                        </td>
                      </tr>
                    ) : (
                      displayedLeads.map(b => (
                        <tr key={b.id}>
                          <td>
                            <strong style={{ color: '#0F172A', display: 'block' }}>{b.creatorName}</strong>
                            <a href={`mailto:${b.email}`} style={{ fontSize: '0.8rem', color: '#50B1FF' }}>{b.email}</a>
                          </td>
                          <td>
                            <div><strong style={{ color: '#0F172A' }}>{b.planTitle || 'Strategy Session'}</strong></div>
                            <small style={{ color: '#16A34A', fontWeight: 700, display: 'block' }}>{b.amount || '₹1,999'} • {b.planDuration || '45 Mins'}</small>
                            {b.paymentId && (
                              <span style={{ display: 'inline-block', marginTop: 4, fontSize: '0.72rem', fontWeight: 700, color: '#15803D', background: '#DCFCE7', padding: '2px 7px', borderRadius: 6 }}>
                                Paid • {b.paymentId}
                              </span>
                            )}
                          </td>
                          <td>
                            <a href={b.channelUrl} target="_blank" rel="noreferrer" style={{ color: '#50B1FF', fontWeight: 600, textDecoration: 'underline', fontSize: '0.86rem' }}>
                              {b.channelUrl}
                            </a>
                          </td>
                          <td>
                            <span style={{ fontSize: '0.86rem', color: '#475569' }}>{b.topic || 'Packaging Audit'}</span>
                          </td>
                          <td>
                            <div><strong>{b.preferredDate || 'TBD'}</strong></div>
                            <small style={{ color: '#64748B' }}>{b.preferredTime || ''}</small>
                          </td>
                          <td>
                            <button
                              type="button"
                              className={b.meetInviteSent ? 'btn btn-secondary' : 'btn btn-primary'}
                              style={{ padding: '6px 12px', fontSize: '0.78rem', whiteSpace: 'nowrap' }}
                              onClick={() => openMeetInviteModal(b)}
                            >
                              {b.meetInviteSent ? 'Meet Sent ✓ (Resend)' : 'Send Meet Link'}
                            </button>
                          </td>
                          <td>
                            <select
                              className="admin-select"
                              style={{ padding: '6px 10px', fontSize: '0.82rem', borderRadius: 8, fontWeight: 700 }}
                              value={b.status}
                              onChange={(e) => handleBookingStatusChange(b.id, e.target.value)}
                            >
                              <option value="New">🟢 New Lead</option>
                              <option value="Contacted">🟡 Contacted</option>
                              <option value="Scheduled">🔵 Scheduled</option>
                              <option value="Completed">⚪ Completed</option>
                            </select>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>

          </div>
        )}

        {/* ==========================================================================
           TAB: TESTIMONIALS MANAGEMENT
           ========================================================================== */}
        {activeTab === 'testimonials' && (
          <div className="admin-card">
            <div className="admin-card-header">
              <div>
                <h2>Client Testimonials ({storeData?.testimonials?.length || 0})</h2>
                <p style={{ fontSize: '0.84rem', color: '#64748B', marginTop: 2 }}>
                  Manage the verified creator reviews and feedback displayed on the homepage.
                </p>
              </div>

              <div style={{ display: 'flex', gap: 10, alignItems: 'center', flexWrap: 'wrap' }}>
                <input
                  type="text"
                  className="admin-search-input"
                  placeholder="Search by creator name or quote..."
                  value={searchTestimonialsQuery}
                  onChange={(e) => setSearchTestimonialsQuery(e.target.value)}
                  style={{ width: 260 }}
                />
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() => setShowAddTestimonial(true)}
                  style={{ padding: '9px 18px', fontSize: '0.88rem' }}
                >
                  <Plus size={16} />
                  <span>Add New Testimonial</span>
                </button>
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))', gap: 20, marginTop: 16 }}>
              {(storeData?.testimonials || [])
                .filter(t => {
                  const q = (searchTestimonialsQuery || '').toLowerCase();
                  return (t.author || '').toLowerCase().includes(q) || (t.text || '').toLowerCase().includes(q) || (t.channel || '').toLowerCase().includes(q);
                })
                .map((t, idx) => (
                  <div
                    key={t.id || idx}
                    style={{
                      background: '#FFFFFF',
                      border: '1px solid #E2E8F0',
                      borderRadius: 16,
                      padding: 20,
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'space-between',
                      boxShadow: '0 4px 12px rgba(15, 23, 42, 0.04)',
                      position: 'relative'
                    }}
                  >
                    <div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                        <div style={{ display: 'flex', gap: 2, color: '#F59E0B' }}>
                          {'★'.repeat(t.rating || 5)}
                        </div>
                        <span style={{ fontSize: '0.75rem', fontWeight: 700, background: '#EFF6FF', color: '#2563EB', padding: '3px 8px', borderRadius: 9999 }}>
                          #{idx + 1}
                        </span>
                      </div>

                      <p style={{ fontSize: '0.92rem', color: '#334155', lineHeight: 1.6, fontStyle: 'italic', marginBottom: 16 }}>
                        "{t.text}"
                      </p>
                    </div>

                    <div style={{ paddingTop: 14, borderTop: '1px solid #F1F5F9', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 10, minWidth: 0 }}>
                        <img
                          src={t.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100'}
                          alt={t.author}
                          style={{ width: 40, height: 40, borderRadius: '50%', objectFit: 'cover', border: '2px solid #E2E8F0', flexShrink: 0 }}
                          onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100'; }}
                        />
                        <div style={{ minWidth: 0 }}>
                          <div style={{ fontWeight: 700, fontSize: '0.92rem', color: '#0F172A', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                            {t.author}
                          </div>
                          <div style={{ fontSize: '0.8rem', color: '#0284C7', fontWeight: 600 }}>
                            {t.channel}
                          </div>
                        </div>
                      </div>

                      <div style={{ display: 'flex', gap: 6, flexShrink: 0 }}>
                        <button
                          type="button"
                          className="admin-action-btn"
                          onClick={() => setEditingTestimonial({ ...t })}
                          title="Edit Testimonial"
                        >
                          <Edit3 size={15} />
                        </button>
                        <button
                          type="button"
                          className="admin-action-btn admin-action-btn-danger"
                          onClick={() => handleDeleteTestimonial(t.id)}
                          title="Delete Testimonial"
                        >
                          <Trash2 size={15} />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        )}

        {/* ==========================================================================
           TAB: ABOUT PAGE IMAGES
           ========================================================================== */}
        {activeTab === 'about-page' && (
          <div className="admin-card">
            <div className="admin-card-header">
              <div>
                <h2>About Page Images Configuration</h2>
                <p style={{ fontSize: '0.84rem', color: '#64748B', marginTop: 2 }}>
                  Edit all images on the About page directly using image URLs or local paths (e.g. <code>/about/my-img.png</code> or <code>https://...</code>).
                </p>
              </div>
            </div>

            <form onSubmit={handleSaveSettings}>
              <h3 style={{ fontSize: '1rem', fontWeight: 700, color: '#0F172A', marginBottom: 14 }}>
                Hero &amp; Bottom CTA Images
              </h3>

              <div className="form-row">
                <div className="admin-form-group">
                  <label>Hero Cutout Image Link</label>
                  <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                    <input
                      type="text"
                      className="admin-input"
                      placeholder="/aryan-hero-up.png or https://..."
                      value={settingsForm.aboutHeroImage ?? '/aryan-hero-up.png'}
                      onChange={(e) => setSettingsForm({ ...settingsForm, aboutHeroImage: e.target.value })}
                      style={{ flex: 1 }}
                    />
                    <button
                      type="button"
                      className="btn btn-secondary"
                      style={{ padding: '10px 12px' }}
                      onClick={() => setSettingsForm((prev) => ({ ...prev, aboutHeroImage: '/aryan-hero-up.png' }))}
                    >
                      Reset
                    </button>
                  </div>
                  {(settingsForm.aboutHeroImage || '/aryan-hero-up.png') && (
                    <img
                      src={settingsForm.aboutHeroImage || '/aryan-hero-up.png'}
                      alt="Hero Preview"
                      style={{ marginTop: 10, height: 100, width: 'auto', objectFit: 'contain', borderRadius: 10, border: '1px solid #E2E8F0', background: '#F8FAFC', padding: 4 }}
                    />
                  )}
                </div>

                <div className="admin-form-group">
                  <label>Bottom &ldquo;Your Turn&rdquo; Avatar Image Link</label>
                  <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                    <input
                      type="text"
                      className="admin-input"
                      placeholder="/about/aryan-avatar.jpg or https://..."
                      value={settingsForm.aboutAvatarImage ?? '/about/aryan-avatar.jpg'}
                      onChange={(e) => setSettingsForm({ ...settingsForm, aboutAvatarImage: e.target.value })}
                      style={{ flex: 1 }}
                    />
                    <button
                      type="button"
                      className="btn btn-secondary"
                      style={{ padding: '10px 12px' }}
                      onClick={() => setSettingsForm((prev) => ({ ...prev, aboutAvatarImage: '/about/aryan-avatar.jpg' }))}
                    >
                      Reset
                    </button>
                  </div>
                  {(settingsForm.aboutAvatarImage || '/about/aryan-avatar.jpg') && (
                    <img
                      src={settingsForm.aboutAvatarImage || '/about/aryan-avatar.jpg'}
                      alt="Avatar Preview"
                      style={{ marginTop: 10, width: 72, height: 72, objectFit: 'cover', borderRadius: '50%', border: '2px solid #0F172A' }}
                    />
                  )}
                </div>
              </div>

              <hr style={{ border: 'none', borderTop: '1px solid #E2E8F0', margin: '24px 0' }} />

              <h3 style={{ fontSize: '1rem', fontWeight: 700, color: '#0F172A', marginBottom: 6 }}>
                &ldquo;What I Believe&rdquo; — YouTube Feed Simulator (8 Cards)
              </h3>
              <p style={{ fontSize: '0.82rem', color: '#64748B', marginBottom: 18 }}>
                Paste an image link for any card below. Leave blank to keep its default placeholder card.
              </p>

              <div className="admin-form-group" style={{ marginBottom: 20 }}>
                <label>Card 3 (Winner Pop-Out): &ldquo;You Can&rsquo;t Skip Me&rdquo; Image Link</label>
                <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                  <input
                    type="text"
                    className="admin-input"
                    placeholder="https://... (leave empty for blue YOU CAN'T SKIP ME card)"
                    value={settingsForm.aboutWinnerImage || ''}
                    onChange={(e) => setSettingsForm({ ...settingsForm, aboutWinnerImage: e.target.value })}
                    style={{ flex: 1 }}
                  />
                  {settingsForm.aboutWinnerImage && (
                    <button
                      type="button"
                      className="btn btn-secondary"
                      style={{ padding: '10px 14px', color: '#DC2626' }}
                      onClick={() => setSettingsForm((prev) => ({ ...prev, aboutWinnerImage: '' }))}
                    >
                      Clear
                    </button>
                  )}
                </div>
                {settingsForm.aboutWinnerImage && (
                  <img
                    src={settingsForm.aboutWinnerImage}
                    alt="Winner Card Preview"
                    style={{ marginTop: 10, width: 220, aspectRatio: '16/10.2', objectFit: 'cover', borderRadius: 10, border: '2px solid #0F172A' }}
                  />
                )}
              </div>

              <div className="form-row" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))' }}>
                {[
                  { key: 'aboutFeedCard1', label: 'Card 1 ("meh.") Image Link' },
                  { key: 'aboutFeedCard2', label: 'Card 2 ("same old") Image Link' },
                  { key: 'aboutFeedCard4', label: 'Card 4 ("ok.") Image Link' },
                  { key: 'aboutFeedCard5', label: 'Card 5 ("blah") Image Link' },
                  { key: 'aboutFeedCard6', label: 'Card 6 ("seen it") Image Link' },
                  { key: 'aboutFeedCard7', label: 'Card 7 ("next.") Image Link' },
                  { key: 'aboutFeedCard8', label: 'Card 8 ("skip") Image Link' },
                ].map((field) => (
                  <div className="admin-form-group" key={field.key}>
                    <label>{field.label}</label>
                    <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                      <input
                        type="text"
                        className="admin-input"
                        placeholder="https://... or /about/..."
                        value={settingsForm[field.key] || ''}
                        onChange={(e) => setSettingsForm({ ...settingsForm, [field.key]: e.target.value })}
                        style={{ flex: 1 }}
                      />
                      {settingsForm[field.key] && (
                        <button
                          type="button"
                          className="btn btn-secondary"
                          style={{ padding: '10px 12px', color: '#DC2626' }}
                          onClick={() => setSettingsForm((prev) => ({ ...prev, [field.key]: '' }))}
                        >
                          Clear
                        </button>
                      )}
                    </div>
                    {settingsForm[field.key] && (
                      <img
                        src={settingsForm[field.key]}
                        alt={field.label}
                        style={{ marginTop: 8, width: 160, aspectRatio: '16/10.2', objectFit: 'cover', borderRadius: 8, border: '1px solid #CBD5E1' }}
                      />
                    )}
                  </div>
                ))}
              </div>

              <div style={{ marginTop: 24 }}>
                <button type="submit" className="btn btn-primary" style={{ padding: '12px 28px' }}>
                  Save About Page Images ✨
                </button>
              </div>
            </form>
          </div>
        )}

        {/* ==========================================================================
           TAB 8: SITE SETTINGS & METRICS
           ========================================================================== */}
        {activeTab === 'settings' && (
          <div className="admin-card">
            <div className="admin-card-header">
              <div>
                <h2>Site Metrics & Content Configuration</h2>
                <p style={{ fontSize: '0.84rem', color: '#64748B', marginTop: 2 }}>Edit hero headline, verified stats, designer branding, and payment keys.</p>
              </div>
            </div>

            <form onSubmit={handleSaveSettings}>
              <div className="form-row">
                <div className="admin-form-group">
                  <label>Designer / Studio Name</label>
                  <input
                    type="text"
                    className="admin-input"
                    value={settingsForm.designerName || ''}
                    onChange={(e) => setSettingsForm({ ...settingsForm, designerName: e.target.value })}
                  />
                </div>
                <div className="admin-form-group">
                  <label>Hero Floating Badge</label>
                  <input
                    type="text"
                    className="admin-input"
                    value={settingsForm.heroBadge || ''}
                    onChange={(e) => setSettingsForm({ ...settingsForm, heroBadge: e.target.value })}
                  />
                </div>
              </div>

              <div className="admin-form-group">
                <label>Hero Main Headline</label>
                <input
                  type="text"
                  className="admin-input"
                  value={settingsForm.heroHeadline || ''}
                  onChange={(e) => setSettingsForm({ ...settingsForm, heroHeadline: e.target.value })}
                />
              </div>

              <div className="admin-form-group">
                <label>Hero Subtext / Bio Description</label>
                <textarea
                  className="admin-textarea"
                  rows="3"
                  value={settingsForm.heroSubhead || ''}
                  onChange={(e) => setSettingsForm({ ...settingsForm, heroSubhead: e.target.value })}
                ></textarea>
              </div>

              <div className="form-row" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))' }}>
                <div className="admin-form-group">
                  <label>Total Views Metric</label>
                  <input
                    type="text"
                    className="admin-input"
                    value={settingsForm.totalViews || ''}
                    onChange={(e) => setSettingsForm({ ...settingsForm, totalViews: e.target.value })}
                  />
                </div>
                <div className="admin-form-group">
                  <label>Avg CTR Stat</label>
                  <input
                    type="text"
                    className="admin-input"
                    value={settingsForm.avgCtr || ''}
                    onChange={(e) => setSettingsForm({ ...settingsForm, avgCtr: e.target.value })}
                  />
                </div>
                <div className="admin-form-group">
                  <label>Top Creators Count</label>
                  <input
                    type="text"
                    className="admin-input"
                    value={settingsForm.creatorsCount || ''}
                    onChange={(e) => setSettingsForm({ ...settingsForm, creatorsCount: e.target.value })}
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="admin-form-group">
                  <label>1-on-1 Strategy Price Default</label>
                  <input
                    type="text"
                    className="admin-input"
                    value={settingsForm.callPrice || ''}
                    onChange={(e) => setSettingsForm({ ...settingsForm, callPrice: e.target.value })}
                  />
                </div>
                <div className="admin-form-group">
                  <label>Razorpay Key ID (Optional)</label>
                  <input
                    type="text"
                    className="admin-input"
                    placeholder="rzp_live_..."
                    value={settingsForm.razorpayKeyId || ''}
                    onChange={(e) => setSettingsForm({ ...settingsForm, razorpayKeyId: e.target.value })}
                  />
                </div>
              </div>

              <div style={{ marginTop: 24 }}>
                <button type="submit" className="btn btn-primary" style={{ padding: '12px 28px' }}>
                  Save All Settings ✨
                </button>
              </div>
            </form>
          </div>
        )}

      </main>

      {/* ==========================================================================
         MODAL: ADD NEW WORKED WITH CLIENT
         ========================================================================== */}
      {showAddClient && (
        <div className="admin-modal" onClick={() => setShowAddClient(false)}>
          <div className="admin-modal-box" onClick={(e) => e.stopPropagation()} style={{ maxWidth: 520 }}>
            <h3 className="admin-modal-title">Add Worked With Client</h3>
            <p style={{ fontSize: '0.86rem', color: '#64748B', marginTop: -14, marginBottom: 18 }}>
              This creator will appear in the continuous &ldquo;Worked With&rdquo; logo marquee on the landing page.
            </p>

            <form onSubmit={handleCreateClient}>
              <div className="admin-form-group">
                <label>Creator / Channel Name</label>
                <input
                  type="text"
                  className="admin-input"
                  placeholder="e.g. Mariano Razo"
                  value={newClient.name}
                  onChange={(e) => setNewClient({ ...newClient, name: e.target.value })}
                  required
                />
              </div>

              <div className="form-row">
                <div className="admin-form-group">
                  <label>Handle / Tag</label>
                  <input
                    type="text"
                    className="admin-input"
                    placeholder="@MarianoRazo"
                    value={newClient.handle}
                    onChange={(e) => setNewClient({ ...newClient, handle: e.target.value })}
                  />
                </div>
                <div className="admin-form-group">
                  <label>Subscribers</label>
                  <input
                    type="text"
                    className="admin-input"
                    placeholder="49.5M Subs"
                    value={newClient.subs}
                    onChange={(e) => setNewClient({ ...newClient, subs: e.target.value })}
                  />
                </div>
              </div>

              <div className="admin-form-group">
                <label>Avatar / Profile Image URL</label>
                <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                  <input
                    type="url"
                    className="admin-input"
                    placeholder="https://yt3.googleusercontent.com/..."
                    value={newClient.avatar}
                    onChange={(e) => setNewClient({ ...newClient, avatar: e.target.value })}
                    style={{ flex: 1 }}
                    required
                  />
                  {newClient.avatar && (
                    <img
                      src={newClient.avatar}
                      alt=""
                      style={{ width: 38, height: 38, borderRadius: '50%', objectFit: 'cover', border: '2px solid #50B1FF' }}
                      onError={(e) => { e.target.style.display = 'none'; }}
                    />
                  )}
                </div>
              </div>

              <div className="admin-modal-actions">
                <button type="button" className="btn btn-secondary" onClick={() => setShowAddClient(false)}>Cancel</button>
                <button type="submit" className="btn btn-primary">Add Client</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL: EDIT WORKED WITH CLIENT */}
      {editingClient && (
        <div className="admin-modal" onClick={() => setEditingClient(null)}>
          <div className="admin-modal-box" onClick={(e) => e.stopPropagation()} style={{ maxWidth: 520 }}>
            <h3 className="admin-modal-title">Edit Worked With Client</h3>
            <form onSubmit={handleUpdateClient}>
              <div className="admin-form-group">
                <label>Creator / Channel Name</label>
                <input
                  type="text"
                  className="admin-input"
                  value={editingClient.name || ''}
                  onChange={(e) => setEditingClient({ ...editingClient, name: e.target.value })}
                  required
                />
              </div>

              <div className="form-row">
                <div className="admin-form-group">
                  <label>Handle / Tag</label>
                  <input
                    type="text"
                    className="admin-input"
                    value={editingClient.handle || ''}
                    onChange={(e) => setEditingClient({ ...editingClient, handle: e.target.value })}
                  />
                </div>
                <div className="admin-form-group">
                  <label>Subscribers</label>
                  <input
                    type="text"
                    className="admin-input"
                    value={editingClient.subs || ''}
                    onChange={(e) => setEditingClient({ ...editingClient, subs: e.target.value })}
                  />
                </div>
              </div>

              <div className="admin-form-group">
                <label>Avatar / Profile Image URL</label>
                <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                  <input
                    type="url"
                    className="admin-input"
                    value={editingClient.avatar || ''}
                    onChange={(e) => setEditingClient({ ...editingClient, avatar: e.target.value })}
                    style={{ flex: 1 }}
                    required
                  />
                  {editingClient.avatar && (
                    <img
                      src={editingClient.avatar}
                      alt=""
                      style={{ width: 38, height: 38, borderRadius: '50%', objectFit: 'cover', border: '2px solid #50B1FF' }}
                      onError={(e) => { e.target.style.display = 'none'; }}
                    />
                  )}
                </div>
              </div>

              <div className="admin-modal-actions">
                <button type="button" className="btn btn-secondary" onClick={() => setEditingClient(null)}>Cancel</button>
                <button type="submit" className="btn btn-primary">Save Changes</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ==========================================================================
         MODAL: ADD CALL / MENTORSHIP PACKAGE
         ========================================================================== */}
      {showAddPlan && (
        <div className="admin-modal" onClick={() => setShowAddPlan(false)}>
          <div className="admin-modal-box" onClick={(e) => e.stopPropagation()} style={{ maxWidth: 580 }}>
            <h3 className="admin-modal-title">Add Mentorship / Call Package</h3>
            <p style={{ fontSize: '0.86rem', color: '#64748B', marginTop: -14, marginBottom: 18 }}>
              This package card will appear on the landing page 1:1 call section.
            </p>

            <form onSubmit={handleCreatePlan}>
              <div className="form-row">
                <div className="admin-form-group">
                  <label>Package Title</label>
                  <input
                    type="text"
                    className="admin-input"
                    placeholder="e.g. Designer Mentorship Call"
                    value={newPlan.title}
                    onChange={(e) => setNewPlan({ ...newPlan, title: e.target.value })}
                    required
                  />
                </div>
                <div className="admin-form-group">
                  <label>Badge Pill Text</label>
                  <input
                    type="text"
                    className="admin-input"
                    placeholder="For Designers"
                    value={newPlan.badge}
                    onChange={(e) => setNewPlan({ ...newPlan, badge: e.target.value })}
                    required
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="admin-form-group">
                  <label>Price</label>
                  <input
                    type="text"
                    className="admin-input"
                    placeholder="₹699"
                    value={newPlan.price}
                    onChange={(e) => setNewPlan({ ...newPlan, price: e.target.value })}
                    required
                  />
                </div>
                <div className="admin-form-group">
                  <label>Duration / Meta</label>
                  <input
                    type="text"
                    className="admin-input"
                    placeholder="30 Minutes · 1:1 Call"
                    value={newPlan.duration}
                    onChange={(e) => setNewPlan({ ...newPlan, duration: e.target.value })}
                    required
                  />
                </div>
              </div>

              <div className="admin-form-group">
                <label>Description</label>
                <textarea
                  className="admin-textarea"
                  rows={3}
                  placeholder="Personalized guidance on thumbnail designing, ideation, composition..."
                  value={newPlan.description}
                  onChange={(e) => setNewPlan({ ...newPlan, description: e.target.value })}
                  required
                />
              </div>

              <div className="admin-form-group">
                <label>Green Tagline (Bottom)</label>
                <input
                  type="text"
                  className="admin-input"
                  placeholder="Get clarity and direction to grow as a designer."
                  value={newPlan.tagline}
                  onChange={(e) => setNewPlan({ ...newPlan, tagline: e.target.value })}
                />
              </div>

              <div className="admin-modal-actions">
                <button type="button" className="btn btn-secondary" onClick={() => setShowAddPlan(false)}>Cancel</button>
                <button type="submit" className="btn btn-primary">Add Package</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL: EDIT CALL / MENTORSHIP PACKAGE */}
      {editingPlan && (
        <div className="admin-modal" onClick={() => setEditingPlan(null)}>
          <div className="admin-modal-box" onClick={(e) => e.stopPropagation()} style={{ maxWidth: 580 }}>
            <h3 className="admin-modal-title">Edit Mentorship / Call Package</h3>
            <form onSubmit={handleUpdatePlan}>
              <div className="form-row">
                <div className="admin-form-group">
                  <label>Package Title</label>
                  <input
                    type="text"
                    className="admin-input"
                    value={editingPlan.title || ''}
                    onChange={(e) => setEditingPlan({ ...editingPlan, title: e.target.value })}
                    required
                  />
                </div>
                <div className="admin-form-group">
                  <label>Badge Pill Text</label>
                  <input
                    type="text"
                    className="admin-input"
                    value={editingPlan.badge || ''}
                    onChange={(e) => setEditingPlan({ ...editingPlan, badge: e.target.value })}
                    required
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="admin-form-group">
                  <label>Price</label>
                  <input
                    type="text"
                    className="admin-input"
                    value={editingPlan.price || ''}
                    onChange={(e) => setEditingPlan({ ...editingPlan, price: e.target.value })}
                    required
                  />
                </div>
                <div className="admin-form-group">
                  <label>Duration / Meta</label>
                  <input
                    type="text"
                    className="admin-input"
                    value={editingPlan.duration || ''}
                    onChange={(e) => setEditingPlan({ ...editingPlan, duration: e.target.value })}
                    required
                  />
                </div>
              </div>

              <div className="admin-form-group">
                <label>Description</label>
                <textarea
                  className="admin-textarea"
                  rows={3}
                  value={editingPlan.description || ''}
                  onChange={(e) => setEditingPlan({ ...editingPlan, description: e.target.value })}
                  required
                />
              </div>

              <div className="admin-form-group">
                <label>Green Tagline (Bottom)</label>
                <input
                  type="text"
                  className="admin-input"
                  value={editingPlan.tagline || ''}
                  onChange={(e) => setEditingPlan({ ...editingPlan, tagline: e.target.value })}
                />
              </div>

              <div className="admin-modal-actions">
                <button type="button" className="btn btn-secondary" onClick={() => setEditingPlan(null)}>Cancel</button>
                <button type="submit" className="btn btn-primary">Save Changes</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ==========================================================================
         MODAL: ADD FAQ
         ========================================================================== */}
      {showAddFaq && (
        <div className="admin-modal" onClick={() => setShowAddFaq(false)}>
          <div className="admin-modal-box" onClick={(e) => e.stopPropagation()} style={{ maxWidth: 540 }}>
            <h3 className="admin-modal-title">Add Frequently Asked Question</h3>
            <p style={{ fontSize: '0.86rem', color: '#64748B', marginTop: -14, marginBottom: 18 }}>
              This question and answer will appear in the accordion FAQ on the landing page.
            </p>

            <form onSubmit={handleCreateFaq}>
              <div className="admin-form-group">
                <label>Question</label>
                <input
                  type="text"
                  className="admin-input"
                  placeholder="e.g. Do you have any offer for A/B testing?"
                  value={newFaq.question}
                  onChange={(e) => setNewFaq({ ...newFaq, question: e.target.value })}
                  required
                />
              </div>

              <div className="admin-form-group">
                <label>Answer</label>
                <textarea
                  className="admin-textarea"
                  rows={4}
                  placeholder="e.g. Yeah, I offer 3 thumbnails with totally 3 different concepts..."
                  value={newFaq.answer}
                  onChange={(e) => setNewFaq({ ...newFaq, answer: e.target.value })}
                  required
                />
              </div>

              <div className="admin-modal-actions">
                <button type="button" className="btn btn-secondary" onClick={() => setShowAddFaq(false)}>Cancel</button>
                <button type="submit" className="btn btn-primary">Add FAQ</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL: EDIT FAQ */}
      {editingFaq && (
        <div className="admin-modal" onClick={() => setEditingFaq(null)}>
          <div className="admin-modal-box" onClick={(e) => e.stopPropagation()} style={{ maxWidth: 540 }}>
            <h3 className="admin-modal-title">Edit Frequently Asked Question</h3>
            <form onSubmit={handleUpdateFaq}>
              <div className="admin-form-group">
                <label>Question</label>
                <input
                  type="text"
                  className="admin-input"
                  value={editingFaq.question || ''}
                  onChange={(e) => setEditingFaq({ ...editingFaq, question: e.target.value })}
                  required
                />
              </div>

              <div className="admin-form-group">
                <label>Answer</label>
                <textarea
                  className="admin-textarea"
                  rows={4}
                  value={editingFaq.answer || ''}
                  onChange={(e) => setEditingFaq({ ...editingFaq, answer: e.target.value })}
                  required
                />
              </div>

              <div className="admin-modal-actions">
                <button type="button" className="btn btn-secondary" onClick={() => setEditingFaq(null)}>Cancel</button>
                <button type="submit" className="btn btn-primary">Save Changes</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ==========================================================================
         MODAL: ADD NEW CASE STUDY
         ========================================================================== */}
      {showAddCaseStudy && (
        <div className="admin-modal" onClick={() => setShowAddCaseStudy(false)}>
          <div className="admin-modal-box" onClick={(e) => e.stopPropagation()} style={{ maxWidth: 680 }}>
            <h3 className="admin-modal-title">Add Client Case Study & Proof</h3>
            <p style={{ fontSize: '0.86rem', color: '#64748B', marginTop: -14, marginBottom: 18 }}>
              Add a client review window with WhatsApp feedback and video metrics or article breakdown.
            </p>

            <form onSubmit={handleCreateCaseStudy}>
              <div className="form-row">
                <div className="admin-form-group">
                  <label>Creator / Client Name</label>
                  <input
                    type="text"
                    className="admin-input"
                    placeholder="e.g. Kavya Karnatac"
                    value={newCaseStudy.creator}
                    onChange={(e) => setNewCaseStudy({ ...newCaseStudy, creator: e.target.value })}
                    required
                  />
                </div>
                <div className="admin-form-group">
                  <label>Subscriber Count / Subtitle</label>
                  <input
                    type="text"
                    className="admin-input"
                    placeholder="e.g. 2.4M Subscribers"
                    value={newCaseStudy.subscribers}
                    onChange={(e) => setNewCaseStudy({ ...newCaseStudy, subscribers: e.target.value })}
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="admin-form-group">
                  <label>Niche</label>
                  <input
                    type="text"
                    className="admin-input"
                    placeholder="e.g. Documentaries"
                    value={newCaseStudy.niche}
                    onChange={(e) => setNewCaseStudy({ ...newCaseStudy, niche: e.target.value })}
                  />
                </div>
                <div className="admin-form-group">
                  <label>Chat Timestamp / Source</label>
                  <input
                    type="text"
                    className="admin-input"
                    placeholder="e.g. 11:42 AM • WhatsApp"
                    value={newCaseStudy.chatTime}
                    onChange={(e) => setNewCaseStudy({ ...newCaseStudy, chatTime: e.target.value })}
                  />
                </div>
              </div>

              <div className="admin-form-group">
                <label>Creator Avatar Image URL</label>
                <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                  <input
                    type="url"
                    className="admin-input"
                    placeholder="https://images.unsplash.com/..."
                    value={newCaseStudy.avatar}
                    onChange={(e) => setNewCaseStudy({ ...newCaseStudy, avatar: e.target.value })}
                    style={{ flex: 1 }}
                  />
                  {newCaseStudy.avatar && (
                    <img
                      src={newCaseStudy.avatar}
                      alt=""
                      style={{ width: 38, height: 38, borderRadius: '50%', objectFit: 'cover', border: '2px solid #10B981' }}
                      onError={(e) => { e.target.style.display = 'none'; }}
                    />
                  )}
                </div>
              </div>

              <div className="admin-form-group">
                <label>Client WhatsApp Feedback (Message 1)</label>
                <textarea
                  className="admin-textarea"
                  rows={3}
                  placeholder="Kreatix's talent for creating thumbnails is incredible. She just gets the vibe we're going for..."
                  value={newCaseStudy.chatMessage1}
                  onChange={(e) => setNewCaseStudy({ ...newCaseStudy, chatMessage1: e.target.value })}
                  required
                />
              </div>

              <div className="admin-form-group">
                <label>Follow-up Message (Optional Message 2)</label>
                <textarea
                  className="admin-textarea"
                  rows={2}
                  placeholder="Thanks to her, our content not only looks more professional but also feels more 'us'."
                  value={newCaseStudy.chatMessage2}
                  onChange={(e) => setNewCaseStudy({ ...newCaseStudy, chatMessage2: e.target.value })}
                />
              </div>

              {/* Dynamic Video Showcase Carousel List */}
              <div style={{ background: '#F8FAFC', border: '1px solid #E2E8F0', borderRadius: 16, padding: 18, marginTop: 10, marginBottom: 18 }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
                  <div>
                    <strong style={{ display: 'block', fontSize: '0.95rem', color: '#0F172A' }}>
                      🎥 Multi-Video Showcase (Vertical Swipe Carousel)
                    </strong>
                    <span style={{ fontSize: '0.78rem', color: '#64748B' }}>
                      Add as many packaging videos as you want (1, 3, 5, etc.) for this creator.
                    </span>
                  </div>
                  <span style={{ background: '#EFF6FF', color: '#2563EB', fontWeight: 800, fontSize: '0.78rem', padding: '3px 10px', borderRadius: 9999 }}>
                    {newCaseStudy.videos?.length || 0} Video(s)
                  </span>
                </div>

                {(newCaseStudy.videos || []).map((video, idx) => (
                  <div
                    key={video.id || idx}
                    style={{
                      background: '#FFFFFF',
                      border: '1px solid #CBD5E1',
                      borderRadius: 14,
                      padding: 16,
                      marginBottom: 14,
                      boxShadow: '0 2px 8px rgba(0,0,0,0.03)'
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12, paddingBottom: 8, borderBottom: '1px solid #F1F5F9' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        <span style={{ background: '#50B1FF', color: '#FFFFFF', fontSize: '0.75rem', fontWeight: 800, padding: '3px 9px', borderRadius: 6 }}>
                          VIDEO #{idx + 1}
                        </span>
                        <span style={{ fontSize: '0.84rem', fontWeight: 700, color: '#1E293B' }}>
                          {video.title ? (video.title.length > 36 ? video.title.slice(0, 36) + '...' : video.title) : `Video Slide #${idx + 1}`}
                        </span>
                      </div>
                      {(newCaseStudy.videos || []).length > 1 && (
                        <button
                          type="button"
                          onClick={() => handleRemoveVideoFromNew(idx)}
                          style={{
                            background: '#FEE2E2',
                            color: '#DC2626',
                            border: 'none',
                            padding: '4px 10px',
                            borderRadius: 6,
                            fontSize: '0.75rem',
                            fontWeight: 700,
                            cursor: 'pointer'
                          }}
                        >
                          ✕ Remove Video
                        </button>
                      )}
                    </div>

                    <div className="admin-form-group">
                      <label>Showcase Video Title</label>
                      <input
                        type="text"
                        className="admin-input"
                        placeholder="e.g. Inside India's TALLEST waste dump! (we were beaten 🤕)"
                        value={video.title || ''}
                        onChange={(e) => handleVideoChangeInNew(idx, 'title', e.target.value)}
                        required
                      />
                    </div>

                    <div className="admin-form-group">
                      <label>Video Thumbnail URL</label>
                      <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                        <input
                          type="url"
                          className="admin-input"
                          placeholder="https://images.unsplash.com/..."
                          value={video.thumbnail || ''}
                          onChange={(e) => handleVideoChangeInNew(idx, 'thumbnail', e.target.value)}
                          style={{ flex: 1 }}
                          required
                        />
                        {video.thumbnail && (
                          <img
                            src={video.thumbnail}
                            alt=""
                            style={{ width: 64, height: 36, borderRadius: 6, objectFit: 'cover', border: '1px solid #CBD5E1' }}
                            onError={(e) => { e.target.style.display = 'none'; }}
                          />
                        )}
                      </div>
                    </div>

                    <div className="form-row" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(110px, 1fr))' }}>
                      <div className="admin-form-group">
                        <label>Views Count</label>
                        <input
                          type="text"
                          className="admin-input"
                          placeholder="7.0M views"
                          value={video.views || ''}
                          onChange={(e) => handleVideoChangeInNew(idx, 'views', e.target.value)}
                        />
                      </div>
                      <div className="admin-form-group">
                        <label>Time Ago</label>
                        <input
                          type="text"
                          className="admin-input"
                          placeholder="4 months ago"
                          value={video.timeAgo || ''}
                          onChange={(e) => handleVideoChangeInNew(idx, 'timeAgo', e.target.value)}
                        />
                      </div>
                      <div className="admin-form-group">
                        <label>Video Duration</label>
                        <input
                          type="text"
                          className="admin-input"
                          placeholder="20:00"
                          value={video.duration || ''}
                          onChange={(e) => handleVideoChangeInNew(idx, 'duration', e.target.value)}
                        />
                      </div>
                    </div>

                    <div className="form-row">
                      <div className="admin-form-group">
                        <label>Green Metric Badge</label>
                        <input
                          type="text"
                          className="admin-input"
                          placeholder="+24.5% CTR Surge"
                          value={video.badgeGreen || ''}
                          onChange={(e) => handleVideoChangeInNew(idx, 'badgeGreen', e.target.value)}
                        />
                      </div>
                      <div className="admin-form-group">
                        <label>Blue Highlight Badge</label>
                        <input
                          type="text"
                          className="admin-input"
                          placeholder="Rank #1 on Suggested"
                          value={video.badgeBlue || ''}
                          onChange={(e) => handleVideoChangeInNew(idx, 'badgeBlue', e.target.value)}
                        />
                      </div>
                    </div>
                  </div>
                ))}

                <button
                  type="button"
                  onClick={handleAddVideoToNew}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: 8,
                    width: '100%',
                    padding: '11px 16px',
                    background: '#FFFFFF',
                    border: '1.5px dashed #50B1FF',
                    color: '#0284C7',
                    borderRadius: 12,
                    fontWeight: 700,
                    fontSize: '0.88rem',
                    cursor: 'pointer',
                    transition: 'all 0.2s'
                  }}
                >
                  + Add Another Video Slide
                </button>
              </div>

              {/* Written Article Alternative */}
              <div style={{ background: '#F8FAFC', border: '1px solid #E2E8F0', borderRadius: 14, padding: 16, marginBottom: 16 }}>
                <strong style={{ display: 'block', fontSize: '0.9rem', color: '#0F172A', marginBottom: 12 }}>
                  📝 Or Written Case Study Article
                </strong>

                <div className="admin-form-group">
                  <label>Article Title</label>
                  <input
                    type="text"
                    className="admin-input"
                    placeholder="e.g. Mohak Mangal Case Study - How I helped them?"
                    value={newCaseStudy.articleTitle}
                    onChange={(e) => setNewCaseStudy({ ...newCaseStudy, articleTitle: e.target.value })}
                  />
                </div>

                <div className="admin-form-group">
                  <label>Article Description</label>
                  <textarea
                    className="admin-textarea"
                    rows={2}
                    placeholder="Working with Mohak taught me a lot about YouTube packaging strategy..."
                    value={newCaseStudy.articleDesc}
                    onChange={(e) => setNewCaseStudy({ ...newCaseStudy, articleDesc: e.target.value })}
                  />
                </div>

                <div className="admin-form-group">
                  <label>Article Image URL</label>
                  <input
                    type="url"
                    className="admin-input"
                    placeholder="https://..."
                    value={newCaseStudy.articleImage}
                    onChange={(e) => setNewCaseStudy({ ...newCaseStudy, articleImage: e.target.value })}
                  />
                </div>
              </div>

              <div className="admin-modal-actions">
                <button type="button" className="btn btn-secondary" onClick={() => setShowAddCaseStudy(false)}>Cancel</button>
                <button type="submit" className="btn btn-primary">Add Case Study</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ==========================================================================
         MODAL: EDIT EXISTING CASE STUDY
         ========================================================================== */}
      {editingCaseStudy && (
        <div className="admin-modal" onClick={() => setEditingCaseStudy(null)}>
          <div className="admin-modal-box" onClick={(e) => e.stopPropagation()} style={{ maxWidth: 680 }}>
            <h3 className="admin-modal-title">Edit Client Case Study</h3>
            <form onSubmit={handleUpdateCaseStudy}>
              <div className="form-row">
                <div className="admin-form-group">
                  <label>Creator / Client Name</label>
                  <input
                    type="text"
                    className="admin-input"
                    value={editingCaseStudy.creator || ''}
                    onChange={(e) => setEditingCaseStudy({ ...editingCaseStudy, creator: e.target.value })}
                    required
                  />
                </div>
                <div className="admin-form-group">
                  <label>Subscriber Count / Subtitle</label>
                  <input
                    type="text"
                    className="admin-input"
                    value={editingCaseStudy.subscribers || ''}
                    onChange={(e) => setEditingCaseStudy({ ...editingCaseStudy, subscribers: e.target.value })}
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="admin-form-group">
                  <label>Niche</label>
                  <input
                    type="text"
                    className="admin-input"
                    value={editingCaseStudy.niche || ''}
                    onChange={(e) => setEditingCaseStudy({ ...editingCaseStudy, niche: e.target.value })}
                  />
                </div>
                <div className="admin-form-group">
                  <label>Chat Timestamp / Source</label>
                  <input
                    type="text"
                    className="admin-input"
                    value={editingCaseStudy.chatTime || ''}
                    onChange={(e) => setEditingCaseStudy({ ...editingCaseStudy, chatTime: e.target.value })}
                  />
                </div>
              </div>

              <div className="admin-form-group">
                <label>Creator Avatar Image URL</label>
                <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                  <input
                    type="url"
                    className="admin-input"
                    value={editingCaseStudy.avatar || ''}
                    onChange={(e) => setEditingCaseStudy({ ...editingCaseStudy, avatar: e.target.value })}
                    style={{ flex: 1 }}
                  />
                  {editingCaseStudy.avatar && (
                    <img
                      src={editingCaseStudy.avatar}
                      alt=""
                      style={{ width: 38, height: 38, borderRadius: '50%', objectFit: 'cover', border: '2px solid #10B981' }}
                      onError={(e) => { e.target.style.display = 'none'; }}
                    />
                  )}
                </div>
              </div>

              <div className="admin-form-group">
                <label>Client WhatsApp Feedback (Message 1)</label>
                <textarea
                  className="admin-textarea"
                  rows={3}
                  value={editingCaseStudy.chatMessage1 || ''}
                  onChange={(e) => setEditingCaseStudy({ ...editingCaseStudy, chatMessage1: e.target.value })}
                  required
                />
              </div>

              <div className="admin-form-group">
                <label>Follow-up Message (Optional Message 2)</label>
                <textarea
                  className="admin-textarea"
                  rows={2}
                  value={editingCaseStudy.chatMessage2 || ''}
                  onChange={(e) => setEditingCaseStudy({ ...editingCaseStudy, chatMessage2: e.target.value })}
                />
              </div>

              {/* Dynamic Video Showcase Carousel List */}
              <div style={{ background: '#F8FAFC', border: '1px solid #E2E8F0', borderRadius: 16, padding: 18, marginTop: 10, marginBottom: 18 }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
                  <div>
                    <strong style={{ display: 'block', fontSize: '0.95rem', color: '#0F172A' }}>
                      🎥 Multi-Video Showcase (Vertical Swipe Carousel)
                    </strong>
                    <span style={{ fontSize: '0.78rem', color: '#64748B' }}>
                      Add, edit, or remove packaging videos (1, 3, 5, etc.) that visitors can swipe through.
                    </span>
                  </div>
                  <span style={{ background: '#EFF6FF', color: '#2563EB', fontWeight: 800, fontSize: '0.78rem', padding: '3px 10px', borderRadius: 9999 }}>
                    {editingCaseStudy.videos?.length || 0} Video(s)
                  </span>
                </div>

                {(editingCaseStudy.videos || []).map((video, idx) => (
                  <div
                    key={video.id || idx}
                    style={{
                      background: '#FFFFFF',
                      border: '1px solid #CBD5E1',
                      borderRadius: 14,
                      padding: 16,
                      marginBottom: 14,
                      boxShadow: '0 2px 8px rgba(0,0,0,0.03)'
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12, paddingBottom: 8, borderBottom: '1px solid #F1F5F9' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        <span style={{ background: '#50B1FF', color: '#FFFFFF', fontSize: '0.75rem', fontWeight: 800, padding: '3px 9px', borderRadius: 6 }}>
                          VIDEO #{idx + 1}
                        </span>
                        <span style={{ fontSize: '0.84rem', fontWeight: 700, color: '#1E293B' }}>
                          {video.title ? (video.title.length > 36 ? video.title.slice(0, 36) + '...' : video.title) : `Video Slide #${idx + 1}`}
                        </span>
                      </div>
                      {(editingCaseStudy.videos || []).length > 1 && (
                        <button
                          type="button"
                          onClick={() => handleRemoveVideoFromEdit(idx)}
                          style={{
                            background: '#FEE2E2',
                            color: '#DC2626',
                            border: 'none',
                            padding: '4px 10px',
                            borderRadius: 6,
                            fontSize: '0.75rem',
                            fontWeight: 700,
                            cursor: 'pointer'
                          }}
                        >
                          ✕ Remove Video
                        </button>
                      )}
                    </div>

                    <div className="admin-form-group">
                      <label>Showcase Video Title</label>
                      <input
                        type="text"
                        className="admin-input"
                        placeholder="e.g. Inside India's TALLEST waste dump! (we were beaten 🤕)"
                        value={video.title || ''}
                        onChange={(e) => handleVideoChangeInEdit(idx, 'title', e.target.value)}
                        required
                      />
                    </div>

                    <div className="admin-form-group">
                      <label>Video Thumbnail URL</label>
                      <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                        <input
                          type="url"
                          className="admin-input"
                          placeholder="https://images.unsplash.com/..."
                          value={video.thumbnail || ''}
                          onChange={(e) => handleVideoChangeInEdit(idx, 'thumbnail', e.target.value)}
                          style={{ flex: 1 }}
                          required
                        />
                        {video.thumbnail && (
                          <img
                            src={video.thumbnail}
                            alt=""
                            style={{ width: 64, height: 36, borderRadius: 6, objectFit: 'cover', border: '1px solid #CBD5E1' }}
                            onError={(e) => { e.target.style.display = 'none'; }}
                          />
                        )}
                      </div>
                    </div>

                    <div className="form-row" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(110px, 1fr))' }}>
                      <div className="admin-form-group">
                        <label>Views Count</label>
                        <input
                          type="text"
                          className="admin-input"
                          placeholder="7.0M views"
                          value={video.views || ''}
                          onChange={(e) => handleVideoChangeInEdit(idx, 'views', e.target.value)}
                        />
                      </div>
                      <div className="admin-form-group">
                        <label>Time Ago</label>
                        <input
                          type="text"
                          className="admin-input"
                          placeholder="4 months ago"
                          value={video.timeAgo || ''}
                          onChange={(e) => handleVideoChangeInEdit(idx, 'timeAgo', e.target.value)}
                        />
                      </div>
                      <div className="admin-form-group">
                        <label>Video Duration</label>
                        <input
                          type="text"
                          className="admin-input"
                          placeholder="20:00"
                          value={video.duration || ''}
                          onChange={(e) => handleVideoChangeInEdit(idx, 'duration', e.target.value)}
                        />
                      </div>
                    </div>

                    <div className="form-row">
                      <div className="admin-form-group">
                        <label>Green Metric Badge</label>
                        <input
                          type="text"
                          className="admin-input"
                          placeholder="+24.5% CTR Surge"
                          value={video.badgeGreen || ''}
                          onChange={(e) => handleVideoChangeInEdit(idx, 'badgeGreen', e.target.value)}
                        />
                      </div>
                      <div className="admin-form-group">
                        <label>Blue Highlight Badge</label>
                        <input
                          type="text"
                          className="admin-input"
                          placeholder="Rank #1 on Suggested"
                          value={video.badgeBlue || ''}
                          onChange={(e) => handleVideoChangeInEdit(idx, 'badgeBlue', e.target.value)}
                        />
                      </div>
                    </div>
                  </div>
                ))}

                <button
                  type="button"
                  onClick={handleAddVideoToEdit}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: 8,
                    width: '100%',
                    padding: '11px 16px',
                    background: '#FFFFFF',
                    border: '1.5px dashed #50B1FF',
                    color: '#0284C7',
                    borderRadius: 12,
                    fontWeight: 700,
                    fontSize: '0.88rem',
                    cursor: 'pointer',
                    transition: 'all 0.2s'
                  }}
                >
                  + Add Another Video Slide
                </button>
              </div>

              {/* Written Article Alternative */}
              <div style={{ background: '#F8FAFC', border: '1px solid #E2E8F0', borderRadius: 14, padding: 16, marginBottom: 16 }}>
                <strong style={{ display: 'block', fontSize: '0.9rem', color: '#0F172A', marginBottom: 12 }}>
                  📝 Or Written Case Study Article
                </strong>

                <div className="admin-form-group">
                  <label>Article Title</label>
                  <input
                    type="text"
                    className="admin-input"
                    value={editingCaseStudy.articleTitle || ''}
                    onChange={(e) => setEditingCaseStudy({ ...editingCaseStudy, articleTitle: e.target.value })}
                  />
                </div>

                <div className="admin-form-group">
                  <label>Article Description</label>
                  <textarea
                    className="admin-textarea"
                    rows={2}
                    value={editingCaseStudy.articleDesc || ''}
                    onChange={(e) => setEditingCaseStudy({ ...editingCaseStudy, articleDesc: e.target.value })}
                  />
                </div>

                <div className="admin-form-group">
                  <label>Article Image URL</label>
                  <input
                    type="url"
                    className="admin-input"
                    value={editingCaseStudy.articleImage || ''}
                    onChange={(e) => setEditingCaseStudy({ ...editingCaseStudy, articleImage: e.target.value })}
                  />
                </div>
              </div>

              <div className="admin-modal-actions">
                <button type="button" className="btn btn-secondary" onClick={() => setEditingCaseStudy(null)}>Cancel</button>
                <button type="submit" className="btn btn-primary">Save Changes</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ==========================================================================
         MODALS: ADD WORK, ADD MARQUEE, ADD B&A
         ========================================================================== */}
      {showAddWork && (
        <div className="admin-modal" onClick={() => setShowAddWork(false)}>
          <div className="admin-modal-box" onClick={(e) => e.stopPropagation()}>
            <h3 className="admin-modal-title">Add New Thumbnail to Portfolio</h3>
            <form onSubmit={handleCreateWork}>
              <div className="admin-form-group">
                <label>Video / Project Title</label>
                <input
                  type="text"
                  className="admin-input"
                  placeholder="e.g. Inside India's Floating Slum"
                  value={newWork.title}
                  onChange={(e) => setNewWork({ ...newWork, title: e.target.value })}
                  required
                />
              </div>
              <div className="form-row">
                <div className="admin-form-group">
                  <label>Creator / Channel Name</label>
                  <input
                    type="text"
                    className="admin-input"
                    placeholder="e.g. KK Create"
                    value={newWork.creator}
                    onChange={(e) => setNewWork({ ...newWork, creator: e.target.value })}
                    required
                  />
                </div>
                <div className="admin-form-group">
                  <label>Handle</label>
                  <input
                    type="text"
                    className="admin-input"
                    placeholder="@KKCreate"
                    value={newWork.handle}
                    onChange={(e) => setNewWork({ ...newWork, handle: e.target.value })}
                  />
                </div>
              </div>
              <div className="admin-form-group">
                <label>Creator Profile / Avatar Image URL</label>
                <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
                  <input
                    type="url"
                    className="admin-input"
                    placeholder="https://images.unsplash.com/... or channel avatar link"
                    value={newWork.avatar}
                    onChange={(e) => setNewWork({ ...newWork, avatar: e.target.value })}
                    style={{ flex: 1 }}
                  />
                  {newWork.avatar && (
                    <img
                      src={newWork.avatar}
                      alt="Avatar Preview"
                      style={{ width: 42, height: 42, borderRadius: '50%', objectFit: 'cover', border: '2px solid #50B1FF', flexShrink: 0 }}
                      onError={(e) => { e.target.style.display = 'none'; }}
                    />
                  )}
                </div>
              </div>
              <div className="form-row">
                <div className="admin-form-group">
                  <label>Category</label>
                  <select
                    className="admin-select"
                    value={newWork.category}
                    onChange={(e) => setNewWork({ ...newWork, category: e.target.value })}
                    required
                  >
                    <option value="IRL">IRL</option>
                    <option value="Documentary">Documentary</option>
                    <option value="Tech">Tech</option>
                    <option value="Health">Health</option>
                    <option value="Travel">Travel</option>
                    <option value="Podcast">Podcast</option>
                    <option value="Finance">Finance</option>
                  </select>
                </div>
                <div className="admin-form-group">
                  <label>Views Badge</label>
                  <input
                    type="text"
                    className="admin-input"
                    placeholder="e.g. 12M Views"
                    value={newWork.views}
                    onChange={(e) => setNewWork({ ...newWork, views: e.target.value })}
                  />
                </div>
              </div>
              <div className="admin-form-group">
                <label>Thumbnail Image URL</label>
                <input
                  type="url"
                  className="admin-input"
                  placeholder="https://images.unsplash.com/..."
                  value={newWork.image}
                  onChange={(e) => setNewWork({ ...newWork, image: e.target.value })}
                  required
                />
                {newWork.image && (
                  <div style={{ marginTop: 8, borderRadius: 8, overflow: 'hidden', width: 140, aspectRatio: '16/9', border: '1px solid #E2E8F0' }}>
                    <img
                      src={newWork.image}
                      alt="Thumbnail Preview"
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                      onError={(e) => { e.target.parentElement.style.display = 'none'; }}
                    />
                  </div>
                )}
              </div>
              <div className="admin-form-group">
                <label>Strategy / Project Notes (Optional)</label>
                <textarea
                  className="admin-textarea"
                  rows={2}
                  placeholder="Custom composition engineered for maximum CTR boost..."
                  value={newWork.description}
                  onChange={(e) => setNewWork({ ...newWork, description: e.target.value })}
                />
              </div>
              <div className="admin-modal-actions">
                <button type="button" className="btn btn-secondary" onClick={() => setShowAddWork(false)}>Cancel</button>
                <button type="submit" className="btn btn-primary">Add Thumbnail</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {showAddMarquee && (
        <div className="admin-modal" onClick={() => setShowAddMarquee(false)}>
          <div className="admin-modal-box" onClick={(e) => e.stopPropagation()}>
            <h3 className="admin-modal-title">Add Slide to Thumbnail Stream</h3>
            <form onSubmit={handleCreateMarquee}>
              <div className="admin-form-group">
                <label>Marquee Row</label>
                <select
                  className="admin-select"
                  value={newMarquee.row}
                  onChange={(e) => setNewMarquee({ ...newMarquee, row: e.target.value })}
                >
                  <option value="1">Row 1 (Sliding Right to Left)</option>
                  <option value="2">Row 2 (Sliding Left to Right)</option>
                  <option value="3">Row 3 (Sliding Right to Left)</option>
                </select>
              </div>
              <div className="admin-form-group">
                <label>Slide Title</label>
                <input
                  type="text"
                  className="admin-input"
                  placeholder="e.g. 1 Left in Tokyo Luxury Penthouse"
                  value={newMarquee.title}
                  onChange={(e) => setNewMarquee({ ...newMarquee, title: e.target.value })}
                  required
                />
              </div>
              <div className="admin-form-group">
                <label>Image URL</label>
                <input
                  type="url"
                  className="admin-input"
                  placeholder="https://..."
                  value={newMarquee.img}
                  onChange={(e) => setNewMarquee({ ...newMarquee, img: e.target.value })}
                  required
                />
              </div>
              <div className="admin-modal-actions">
                <button type="button" className="btn btn-secondary" onClick={() => setShowAddMarquee(false)}>Cancel</button>
                <button type="submit" className="btn btn-primary">Add Slide</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {showAddBA && (
        <div className="admin-modal" data-lenis-prevent="true" onClick={() => setShowAddBA(false)}>
          <div className="admin-modal-box" data-lenis-prevent="true" onClick={(e) => e.stopPropagation()}>
            <h3 className="admin-modal-title">Add Before & After Comparison</h3>
            <form onSubmit={handleCreateBA}>
              <div className="admin-form-group">
                <label>Project Title</label>
                <input
                  type="text"
                  className="admin-input"
                  placeholder="e.g. $50 to $21,873 Trading Strategy"
                  value={newBA.title}
                  onChange={(e) => setNewBA({ ...newBA, title: e.target.value })}
                  required
                />
              </div>
              <div className="admin-form-group">
                <label>Category</label>
                <input
                  type="text"
                  className="admin-input"
                  placeholder="Finance / Crypto"
                  value={newBA.category}
                  onChange={(e) => setNewBA({ ...newBA, category: e.target.value })}
                />
              </div>
              <div className="admin-form-group">
                <label>Concept Sketch URL (Before)</label>
                <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                  <input
                    type="url"
                    className="admin-input"
                    placeholder="https://..."
                    value={newBA.beforeImg}
                    onChange={(e) => setNewBA({ ...newBA, beforeImg: e.target.value })}
                    style={{ flex: 1 }}
                    required
                  />
                  {newBA.beforeImg && (
                    <img 
                      src={newBA.beforeImg} 
                      alt="Before" 
                      style={{ width: 64, height: 36, borderRadius: 6, objectFit: 'cover', border: '1px solid #CBD5E1' }}
                      onError={(e) => { e.target.style.display = 'none'; }}
                    />
                  )}
                </div>
              </div>
              <div className="admin-form-group">
                <label>Final Thumbnail URL (After)</label>
                <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                  <input
                    type="url"
                    className="admin-input"
                    placeholder="https://..."
                    value={newBA.afterImg}
                    onChange={(e) => setNewBA({ ...newBA, afterImg: e.target.value })}
                    style={{ flex: 1 }}
                    required
                  />
                  {newBA.afterImg && (
                    <img 
                      src={newBA.afterImg} 
                      alt="After" 
                      style={{ width: 64, height: 36, borderRadius: 6, objectFit: 'cover', border: '1px solid #CBD5E1' }}
                      onError={(e) => { e.target.style.display = 'none'; }}
                    />
                  )}
                </div>
              </div>
              <div className="admin-modal-actions">
                <button type="button" className="btn btn-secondary" onClick={() => setShowAddBA(false)}>Cancel</button>
                <button type="submit" className="btn btn-primary">Add Comparison</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {editingBA && (
        <div className="admin-modal" data-lenis-prevent="true" onClick={() => setEditingBA(null)}>
          <div className="admin-modal-box" data-lenis-prevent="true" onClick={(e) => e.stopPropagation()}>
            <h3 className="admin-modal-title">Edit Before & After Comparison</h3>
            <form onSubmit={handleUpdateBA}>
              <div className="admin-form-group">
                <label>Project Title</label>
                <input
                  type="text"
                  className="admin-input"
                  value={editingBA.title || ''}
                  onChange={(e) => setEditingBA({ ...editingBA, title: e.target.value })}
                  required
                />
              </div>
              <div className="admin-form-group">
                <label>Category</label>
                <input
                  type="text"
                  className="admin-input"
                  value={editingBA.category || ''}
                  onChange={(e) => setEditingBA({ ...editingBA, category: e.target.value })}
                />
              </div>
              <div className="admin-form-group">
                <label>Concept Sketch URL (Before)</label>
                <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                  <input
                    type="url"
                    className="admin-input"
                    value={editingBA.beforeImg || ''}
                    onChange={(e) => setEditingBA({ ...editingBA, beforeImg: e.target.value })}
                    style={{ flex: 1 }}
                    required
                  />
                  {editingBA.beforeImg && (
                    <img 
                      src={editingBA.beforeImg} 
                      alt="Before" 
                      style={{ width: 64, height: 36, borderRadius: 6, objectFit: 'cover', border: '1px solid #CBD5E1' }}
                      onError={(e) => { e.target.style.display = 'none'; }}
                    />
                  )}
                </div>
              </div>
              <div className="admin-form-group">
                <label>Final Thumbnail URL (After)</label>
                <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                  <input
                    type="url"
                    className="admin-input"
                    value={editingBA.afterImg || ''}
                    onChange={(e) => setEditingBA({ ...editingBA, afterImg: e.target.value })}
                    style={{ flex: 1 }}
                    required
                  />
                  {editingBA.afterImg && (
                    <img 
                      src={editingBA.afterImg} 
                      alt="After" 
                      style={{ width: 64, height: 36, borderRadius: 6, objectFit: 'cover', border: '1px solid #CBD5E1' }}
                      onError={(e) => { e.target.style.display = 'none'; }}
                    />
                  )}
                </div>
              </div>
              <div className="admin-modal-actions">
                <button type="button" className="btn btn-secondary" onClick={() => setEditingBA(null)}>Cancel</button>
                <button type="submit" className="btn btn-primary">Save Changes</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ==========================================================================
         MODAL: ADD NEW TESTIMONIAL
         ========================================================================== */}
      {showAddTestimonial && (
        <div className="admin-modal" onClick={() => setShowAddTestimonial(false)}>
          <div className="admin-modal-box" onClick={(e) => e.stopPropagation()} style={{ maxWidth: 580 }}>
            <h3 className="admin-modal-title">Add Client Testimonial</h3>
            <p style={{ fontSize: '0.86rem', color: '#64748B', marginTop: -14, marginBottom: 18 }}>
              Add a verified creator testimonial to display on the homepage.
            </p>

            <form onSubmit={handleCreateTestimonial}>
              <div className="form-row">
                <div className="admin-form-group">
                  <label>Creator / Channel Name</label>
                  <input
                    type="text"
                    className="admin-input"
                    placeholder="e.g. Mariano Razo"
                    value={newTestimonial.author}
                    onChange={(e) => setNewTestimonial({ ...newTestimonial, author: e.target.value })}
                    required
                  />
                </div>
                <div className="admin-form-group">
                  <label>Subscriber Count / Badge</label>
                  <input
                    type="text"
                    className="admin-input"
                    placeholder="e.g. 49.5M Subscribers"
                    value={newTestimonial.channel}
                    onChange={(e) => setNewTestimonial({ ...newTestimonial, channel: e.target.value })}
                    required
                  />
                </div>
              </div>

              <div className="admin-form-group">
                <label>Avatar Image URL</label>
                <input
                  type="url"
                  className="admin-input"
                  placeholder="https://images.unsplash.com/..."
                  value={newTestimonial.avatar}
                  onChange={(e) => setNewTestimonial({ ...newTestimonial, avatar: e.target.value })}
                />
              </div>

              <div className="admin-form-group">
                <label>Testimonial Quote / Review</label>
                <textarea
                  className="admin-input"
                  rows={4}
                  placeholder="Paste what the creator said about working with Aryan..."
                  value={newTestimonial.text}
                  onChange={(e) => setNewTestimonial({ ...newTestimonial, text: e.target.value })}
                  required
                />
              </div>

              <div className="admin-modal-actions">
                <button type="button" className="btn btn-secondary" onClick={() => setShowAddTestimonial(false)}>Cancel</button>
                <button type="submit" className="btn btn-primary">Publish Testimonial</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ==========================================================================
         MODAL: EDIT TESTIMONIAL
         ========================================================================== */}
      {editingTestimonial && (
        <div className="admin-modal" onClick={() => setEditingTestimonial(null)}>
          <div className="admin-modal-box" onClick={(e) => e.stopPropagation()} style={{ maxWidth: 580 }}>
            <h3 className="admin-modal-title">Edit Testimonial</h3>
            <form onSubmit={handleUpdateTestimonial}>
              <div className="form-row">
                <div className="admin-form-group">
                  <label>Creator / Channel Name</label>
                  <input
                    type="text"
                    className="admin-input"
                    value={editingTestimonial.author || ''}
                    onChange={(e) => setEditingTestimonial({ ...editingTestimonial, author: e.target.value })}
                    required
                  />
                </div>
                <div className="admin-form-group">
                  <label>Subscriber Count / Badge</label>
                  <input
                    type="text"
                    className="admin-input"
                    value={editingTestimonial.channel || ''}
                    onChange={(e) => setEditingTestimonial({ ...editingTestimonial, channel: e.target.value })}
                    required
                  />
                </div>
              </div>

              <div className="admin-form-group">
                <label>Avatar Image URL</label>
                <input
                  type="url"
                  className="admin-input"
                  value={editingTestimonial.avatar || ''}
                  onChange={(e) => setEditingTestimonial({ ...editingTestimonial, avatar: e.target.value })}
                />
              </div>

              <div className="admin-form-group">
                <label>Testimonial Quote / Review</label>
                <textarea
                  className="admin-input"
                  rows={4}
                  value={editingTestimonial.text || ''}
                  onChange={(e) => setEditingTestimonial({ ...editingTestimonial, text: e.target.value })}
                  required
                />
              </div>

              <div className="admin-modal-actions">
                <button type="button" className="btn btn-secondary" onClick={() => setEditingTestimonial(null)}>Cancel</button>
                <button type="submit" className="btn btn-primary">Save Changes</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ==========================================================================
         MODAL: SEND GOOGLE MEET INVITE (PRESET EMAIL TEMPLATE)
         ========================================================================== */}
      {meetInviteBooking && (
        <div className="admin-modal" onClick={() => !sendingMeetInvite && setMeetInviteBooking(null)}>
          <div className="admin-modal-box" onClick={(e) => e.stopPropagation()} style={{ maxWidth: 580 }}>
            <h3 className="admin-modal-title">Send Google Meet Invite</h3>
            <p style={{ fontSize: '0.86rem', color: '#64748B', marginTop: -12, marginBottom: 16 }}>
              Sending to <strong>{meetInviteBooking.creatorName}</strong> ({meetInviteBooking.email}) &middot;{' '}
              <strong>{meetInviteBooking.preferredDate}</strong> at <strong>{meetInviteBooking.preferredTime}</strong>
            </p>

            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginBottom: 16 }}>
              <a
                href="https://meet.new"
                target="_blank"
                rel="noreferrer"
                className="btn btn-secondary"
                style={{ padding: '8px 14px', fontSize: '0.82rem' }}
              >
                <ExternalLink size={14} />
                <span>Generate Instant Meet Link (meet.new)</span>
              </a>
              <a
                href={`https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(
                  `Kreatix ${meetInviteBooking.planTitle || 'Strategy Call'} - ${meetInviteBooking.creatorName}`
                )}&add=${encodeURIComponent(meetInviteBooking.email || '')}&details=${encodeURIComponent(
                  `1-on-1 Session with Aryan (Kreatix). Scheduled for ${meetInviteBooking.preferredDate} at ${meetInviteBooking.preferredTime}.`
                )}`}
                target="_blank"
                rel="noreferrer"
                className="btn btn-secondary"
                style={{ padding: '8px 14px', fontSize: '0.82rem' }}
              >
                <Calendar size={14} />
                <span>Open in Google Calendar</span>
              </a>
            </div>

            <form onSubmit={handleSendMeetInvite}>
              <div className="admin-form-group">
                <label>Paste Google Meet Link</label>
                <input
                  type="url"
                  className="admin-input"
                  placeholder="https://meet.google.com/xxx-yyyy-zzz"
                  value={meetLinkInput}
                  onChange={(e) => setMeetLinkInput(e.target.value)}
                  required
                />
              </div>

              <div className="admin-form-group">
                <label>Preset Email Message (Editable)</label>
                <textarea
                  className="admin-textarea"
                  rows={6}
                  value={meetEmailMessage}
                  onChange={(e) => setMeetEmailMessage(e.target.value)}
                  required
                />
              </div>

              <div className="admin-modal-actions">
                <button
                  type="button"
                  className="btn btn-secondary"
                  disabled={sendingMeetInvite}
                  onClick={() => setMeetInviteBooking(null)}
                >
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary" disabled={sendingMeetInvite}>
                  {sendingMeetInvite ? 'Sending Invite...' : 'Send Meet Invite Email 📩'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
