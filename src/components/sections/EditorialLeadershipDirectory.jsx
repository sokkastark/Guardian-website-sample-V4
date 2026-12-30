import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Users,
  ChevronLeft,
  ChevronRight,
  X
} from 'lucide-react';
import { executiveMembers, onsiteTeam, offshoreTeam } from '../../data/team';
import PictureImage from '../common/PictureImage';

function TeamMemberCard({ member, onSelect, compactTitle = false }) {
  return (
    <button
      type="button"
      onClick={(e) => onSelect(member, e.currentTarget)}
      className="p-3.5 sm:p-7 rounded-2xl bg-white border border-slate-200/90 shadow-xs hover:shadow-md hover:border-guardian-teal/50 focus:outline-none focus:ring-2 focus:ring-guardian-teal transition-all cursor-pointer flex flex-col items-center text-center group w-full"
    >
      <div className="w-full max-w-[144px] aspect-[4/5] rounded-xl overflow-hidden bg-slate-100 border border-slate-200/80 shadow-2xs mb-3 sm:mb-4">
        {member.image ? (
          <PictureImage
            src={member.image}
            alt={member.name}
            className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-300"
            loading="lazy"
            decoding="async"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center font-bold text-xl text-guardian-teal">
            {member.initials}
          </div>
        )}
      </div>
      <h4
        className={`font-bold text-guardian-slate-navy group-hover:text-guardian-teal transition-colors ${
          compactTitle ? 'text-sm sm:text-base leading-tight' : 'text-base'
        }`}
      >
        {member.name}
      </h4>
      <div className="text-xs text-guardian-teal font-semibold mt-1">
        {member.role}
      </div>
      <p className="text-xs text-slate-500 mt-2 line-clamp-2 leading-relaxed">
        {member.tagline || member.domain}
      </p>
      <span className="text-xs sm:text-[11px] font-bold text-guardian-teal mt-3 group-hover:underline">
        View Profile →
      </span>
    </button>
  );
}

const MODAL_FOCUSABLE_SELECTOR =
  'button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])';

export default function EditorialLeadershipDirectory() {
  const [selectedMember, setSelectedMember] = useState(null);
  const [activeGroup, setActiveGroup] = useState('executive');
  const modalRef = useRef(null);
  const closeBtnRef = useRef(null);
  const triggerRef = useRef(null);
  const wasOpenRef = useRef(false);

  const openMemberModal = (group, member, triggerEl) => {
    triggerRef.current = triggerEl || null;
    setActiveGroup(group);
    setSelectedMember(member);
  };

  const getMemberList = (group) => {
    if (group === 'executive') return executiveMembers;
    if (group === 'onsite') return onsiteTeam;
    return offshoreTeam;
  };

  const currentList = getMemberList(activeGroup);
  const currentIndex = selectedMember 
    ? currentList.findIndex(m => m.id === selectedMember.id) 
    : -1;

  // Focus management & restoration
  useEffect(() => {
    if (selectedMember && !wasOpenRef.current) {
      wasOpenRef.current = true;
      const timer = setTimeout(() => closeBtnRef.current?.focus(), 30);
      return () => clearTimeout(timer);
    }

    if (!selectedMember && wasOpenRef.current) {
      wasOpenRef.current = false;
      triggerRef.current?.focus();
    }
  }, [selectedMember]);

  useEffect(() => {
    if (!selectedMember) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        setSelectedMember(null);
      } else if (e.key === 'ArrowLeft') {
        setSelectedMember(currentList[(currentIndex - 1 + currentList.length) % currentList.length]);
      } else if (e.key === 'ArrowRight') {
        setSelectedMember(currentList[(currentIndex + 1) % currentList.length]);
      } else if (e.key === 'Tab' && modalRef.current) {
        const focusables = Array.from(
          modalRef.current.querySelectorAll(MODAL_FOCUSABLE_SELECTOR)
        ).filter((el) => el.offsetParent !== null);
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedMember, currentIndex, currentList]);

  const handlePrev = (e) => {
    e.stopPropagation();
    if (currentIndex > 0) {
      setSelectedMember(currentList[currentIndex - 1]);
    } else {
      setSelectedMember(currentList[currentList.length - 1]);
    }
  };

  const handleNext = (e) => {
    e.stopPropagation();
    if (currentIndex < currentList.length - 1) {
      setSelectedMember(currentList[currentIndex + 1]);
    } else {
      setSelectedMember(currentList[0]);
    }
  };

  return (
    <section id="leadership" className="py-20 sm:py-28 bg-white border-b border-slate-200 scroll-mt-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 sm:mb-20">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-guardian-teal/10 text-guardian-teal text-xs font-semibold tracking-wider uppercase mb-3 border border-guardian-teal/20">
            <Users className="w-3.5 h-3.5 text-guardian-teal" />
            <span>LEADERSHIP &amp; GOVERNANCE</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-guardian-slate-navy tracking-tight leading-tight">
            Leadership Team
          </h2>
          <p className="text-base text-slate-500 mt-3 font-normal">
            Members of the team include:
          </p>
        </div>

        {/* 1. EXECUTIVE LEADERSHIP (EDITORIAL ROW LAYOUT) */}
        <div className="space-y-16 sm:space-y-20 mb-24">
          {executiveMembers.map((member) => (
            <div
              key={member.id}
              className="flex flex-col md:flex-row gap-6 sm:gap-8 lg:gap-10 items-start"
            >
              {/* Photo or Initials Monogram Frame */}
              <div className="w-44 h-52 sm:w-48 sm:h-56 shrink-0 rounded-2xl overflow-hidden bg-slate-50 border border-slate-200 shadow-xs relative flex items-center justify-center">
                {member.image ? (
                  <PictureImage
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover object-top"
                    loading="lazy"
                    decoding="async"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-guardian-teal/10 to-guardian-teal/20 text-guardian-teal">
                    <span className="text-3xl font-extrabold tracking-wider">{member.initials || 'ST'}</span>
                    <span className="text-[10px] uppercase font-mono tracking-widest text-slate-500 mt-1 font-semibold">Leadership</span>
                  </div>
                )}
              </div>

              {/* Leader Narrative Details */}
              <div className="flex-1 min-w-0">
                <h3 className="text-2xl sm:text-[28px] font-serif font-bold text-guardian-slate-navy tracking-tight leading-snug">
                  {member.name}
                </h3>
                <div className="text-sm sm:text-[15px] font-bold text-guardian-teal mt-1 mb-3.5">
                  {member.role}
                </div>
                <p className="text-sm sm:text-[15px] text-slate-600 leading-relaxed font-normal">
                  {member.bio}
                </p>

                {member.quote && (
                  <div className="mt-4 pt-3.5 border-t border-slate-100">
                    <p className="text-xs sm:text-sm italic text-slate-500 font-serif leading-relaxed">
                      “{member.quote}”
                    </p>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* 2. ONSITE TEAM (GRID CARDS) */}
        <div className="mb-24">
          <div className="flex items-center gap-3 mb-8">
            <span className="w-1 h-7 bg-guardian-teal rounded-xs" />
            <h3 className="text-xl sm:text-2xl font-serif font-bold text-guardian-slate-navy">
              Onsite Engineering &amp; Clinical Operations
            </h3>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-8">
            {onsiteTeam.map((member) => (
              <TeamMemberCard
                key={member.id}
                member={member}
                onSelect={(selected, el) => openMemberModal('onsite', selected, el)}
              />
            ))}
          </div>
        </div>

        {/* Offshore Engineering Team */}
        <div>
          <div className="flex items-center gap-3 mb-8">
            <span className="w-1 h-7 bg-guardian-teal rounded-xs" />
            <h3 className="text-xl sm:text-2xl font-serif font-bold text-guardian-slate-navy">
              Offshore Engineering &amp; Development Team
            </h3>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-8">
            {offshoreTeam.map((member) => (
              <TeamMemberCard
                key={member.id}
                member={member}
                compactTitle
                onSelect={(selected, el) => openMemberModal('offshore', selected, el)}
              />
            ))}
          </div>
        </div>

      </div>

      {/* MODAL: INDIVIDUAL PROFILE SPOTLIGHT WITH PREV / NEXT CONTROLS */}
      <AnimatePresence>
        {selectedMember && (
          <div 
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/60 backdrop-blur-sm"
            onClick={() => setSelectedMember(null)}
          >
            <motion.div
              ref={modalRef}
              role="dialog"
              aria-modal="true"
              aria-label={selectedMember.name}
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl max-h-[90dvh] overflow-y-auto overscroll-contain bg-white rounded-3xl border border-slate-200 shadow-2xl p-5 sm:p-8 text-guardian-slate-navy"
            >
              {/* Header Controls */}
              <div className="flex items-center justify-between pb-4 mb-5 sm:mb-6 border-b border-slate-100 sticky top-0 bg-white z-10 -mx-5 sm:-mx-8 px-5 sm:px-8 -mt-5 sm:-mt-8 pt-4 sm:pt-6">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Previous team member"
                    className="min-w-10 min-h-10 sm:min-w-9 sm:min-h-9 flex items-center justify-center rounded-full hover:bg-slate-100 text-guardian-teal cursor-pointer transition-colors"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <span className="text-xs font-mono font-bold text-slate-500">
                    {currentIndex + 1} of {currentList.length}
                  </span>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Next team member"
                    className="min-w-10 min-h-10 sm:min-w-9 sm:min-h-9 flex items-center justify-center rounded-full hover:bg-slate-100 text-guardian-teal cursor-pointer transition-colors"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>

                <button
                  ref={closeBtnRef}
                  type="button"
                  onClick={() => setSelectedMember(null)}
                  aria-label="Close profile dialog"
                  className="min-w-11 min-h-11 sm:min-w-9 sm:min-h-9 flex items-center justify-center rounded-full hover:bg-slate-100 text-slate-500 hover:text-guardian-slate-navy transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Profile Body */}
              <div className="flex flex-col sm:flex-row gap-6 sm:gap-8 items-center sm:items-start">
                <div className="w-36 h-48 sm:w-44 sm:h-56 shrink-0 rounded-2xl overflow-hidden bg-slate-50 border border-slate-200 shadow-sm flex items-center justify-center">
                  {selectedMember.image ? (
                    <PictureImage
                      src={selectedMember.image}
                      alt={selectedMember.name}
                      decoding="async"
                      className="w-full h-full object-cover object-top"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center font-extrabold text-3xl text-guardian-teal">
                      {selectedMember.initials || 'ST'}
                    </div>
                  )}
                </div>

                <div className="flex-1 min-w-0 text-left">
                  <span className="text-xs font-mono font-bold uppercase tracking-wider text-guardian-teal">
                    {selectedMember.domain || selectedMember.discipline}
                  </span>
                  <h3 className="text-2xl font-serif font-bold text-guardian-slate-navy mt-1">
                    {selectedMember.name}
                  </h3>
                  <div className="text-sm font-semibold text-guardian-teal mt-0.5">
                    {selectedMember.role}
                  </div>
                  {selectedMember.credentials && (
                    <div className="text-xs text-slate-500 font-mono mt-1">
                      {selectedMember.credentials}
                    </div>
                  )}
                  <p className="text-sm text-slate-600 leading-relaxed mt-4 font-normal">
                    {selectedMember.bio}
                  </p>
                  {selectedMember.quote && (
                    <div className="mt-4 p-3 rounded-xl bg-slate-50 border border-slate-200/80">
                      <p className="text-xs italic text-slate-600 font-serif">
                        “{selectedMember.quote}”
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </section>
  );
}
