import React, { useState, useEffect } from 'react';
import { getProfile, isFollowing, toggleFollow, getCurrentUser } from '../services/storageService';
import { UserCheck, UserPlus, CheckCircle2 } from 'lucide-react';

interface AuthorCardProps {
  authorHandle?: string;
  authorName?: string;
  authorAvatar?: string;
  onSelectProfile?: (handle: string) => void;
  compact?: boolean;
}

export const AuthorCard: React.FC<AuthorCardProps> = ({
  authorHandle = 'dusty',
  authorName = 'Dusty McLean',
  authorAvatar = 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
  onSelectProfile,
  compact = false
}) => {
  const profile = getProfile(authorHandle) || {
    handle: authorHandle,
    name: authorName,
    avatar: authorAvatar,
    bio: 'Benable Curator & Content Strategist',
    followersCount: 120,
    followingCount: 45,
    verified: true
  };

  const currentUser = getCurrentUser();
  const isSelf = currentUser.handle.toLowerCase() === authorHandle.toLowerCase();
  const [following, setFollowing] = useState(isFollowing(authorHandle));

  useEffect(() => {
    setFollowing(isFollowing(authorHandle));
  }, [authorHandle]);

  const handleFollowClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (isSelf) return;
    const newState = toggleFollow(authorHandle);
    setFollowing(newState);
  };

  const handleCardClick = () => {
    if (onSelectProfile) {
      onSelectProfile(authorHandle);
    }
  };

  if (compact) {
    return (
      <div className="flex items-center justify-between gap-3 bg-slate-50/90 p-2.5 rounded-xl border border-slate-200">
        <div 
          onClick={handleCardClick}
          className="flex items-center gap-2.5 cursor-pointer min-w-0 group"
        >
          <img
            src={profile.avatar}
            alt={profile.name}
            className="w-8 h-8 rounded-full object-cover border border-indigo-200 shrink-0 group-hover:ring-2 group-hover:ring-indigo-400 transition-all"
          />
          <div className="min-w-0">
            <div className="flex items-center gap-1">
              <span className="text-xs font-bold text-slate-900 truncate group-hover:text-indigo-600 transition-colors">
                {profile.name}
              </span>
              {profile.verified && <CheckCircle2 className="w-3.5 h-3.5 text-indigo-600 shrink-0" />}
            </div>
            <span className="text-[10px] text-slate-500 block truncate">@{profile.handle}</span>
          </div>
        </div>

        {!isSelf && (
          <button
            onClick={handleFollowClick}
            className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-bold transition-all shrink-0 ${
              following
                ? 'bg-slate-200 text-slate-700 hover:bg-slate-300'
                : 'bg-indigo-600 text-white hover:bg-indigo-700 shadow-2xs'
            }`}
          >
            {following ? (
              <>
                <UserCheck className="w-3 h-3" />
                <span>Following</span>
              </>
            ) : (
              <>
                <UserPlus className="w-3 h-3" />
                <span>Follow</span>
              </>
            )}
          </button>
        )}
      </div>
    );
  }

  return (
    <div className="bg-gradient-to-r from-slate-50 to-indigo-50/30 p-4 rounded-xl border border-slate-200 shadow-2xs">
      <div className="flex items-start justify-between gap-4">
        <div 
          onClick={handleCardClick}
          className="flex items-start gap-3.5 cursor-pointer min-w-0 group flex-1"
        >
          <img
            src={profile.avatar}
            alt={profile.name}
            className="w-12 h-12 rounded-full object-cover border-2 border-white shadow-xs shrink-0 group-hover:ring-2 group-hover:ring-indigo-500 transition-all"
          />
          <div className="min-w-0">
            <div className="flex items-center gap-1.5 flex-wrap">
              <h4 className="text-sm font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">
                {profile.name}
              </h4>
              {profile.verified && <CheckCircle2 className="w-4 h-4 text-indigo-600 shrink-0" />}
              <span className="text-xs text-slate-500">@{profile.handle}</span>
            </div>
            <p className="text-xs text-slate-600 line-clamp-2 mt-1 leading-relaxed">{profile.bio}</p>
            <div className="flex gap-3 text-[11px] font-semibold text-slate-500 mt-2">
              <span><strong className="text-slate-900 font-extrabold">{profile.followersCount}</strong> Followers</span>
              <span>•</span>
              <span><strong className="text-slate-900 font-extrabold">{profile.followingCount}</strong> Following</span>
            </div>
          </div>
        </div>

        {!isSelf && (
          <button
            onClick={handleFollowClick}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-bold transition-all shrink-0 ${
              following
                ? 'bg-slate-200 text-slate-700 hover:bg-slate-300'
                : 'bg-indigo-600 text-white hover:bg-indigo-700 shadow-xs'
            }`}
          >
            {following ? (
              <>
                <UserCheck className="w-3.5 h-3.5" />
                <span>Following</span>
              </>
            ) : (
              <>
                <UserPlus className="w-3.5 h-3.5" />
                <span>Follow</span>
              </>
            )}
          </button>
        )}
      </div>
    </div>
  );
};

export default AuthorCard;
