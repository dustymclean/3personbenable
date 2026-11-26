import React, { useState, useEffect } from 'react';
import {
  getUserProfiles,
  getProfile,
  getCurrentUser,
  setCurrentUserHandle,
  updateProfile,
  getHistory,
  isFollowing,
  toggleFollow,
  HistoryItem
} from '../services/storageService';
import { UserProfile, OptimizedBoard, OptimizedPin } from '../types';
import InteractionSection from './InteractionSection';
import { UserCheck, UserPlus, CheckCircle2, Edit3, MapPin, Globe, Layers, Award, User, Sparkles, Copy } from 'lucide-react';

interface UserProfileViewProps {
  initialHandle?: string;
  onSelectProfile?: (handle: string) => void;
}

export const UserProfileView: React.FC<UserProfileViewProps> = ({
  initialHandle,
  onSelectProfile
}) => {
  const [profiles, setProfiles] = useState<UserProfile[]>(getUserProfiles());
  const [currentUser, setCurrentUser] = useState<UserProfile>(getCurrentUser());
  const [activeHandle, setActiveHandle] = useState<string>(initialHandle || currentUser.handle);
  const [profile, setProfile] = useState<UserProfile | undefined>(getProfile(activeHandle));
  const [isEditing, setIsEditing] = useState(false);
  const [following, setFollowing] = useState(isFollowing(activeHandle));

  // Edit form state
  const [editName, setEditName] = useState('');
  const [editBio, setEditBio] = useState('');
  const [editLocation, setEditLocation] = useState('');
  const [editWebsite, setEditWebsite] = useState('');
  const [editAvatar, setEditAvatar] = useState('');

  useEffect(() => {
    const p = getProfile(activeHandle) || currentUser;
    setProfile(p);
    setFollowing(isFollowing(activeHandle));
    
    setEditName(p.name);
    setEditBio(p.bio);
    setEditLocation(p.location || '');
    setEditWebsite(p.website || '');
    setEditAvatar(p.avatar);
  }, [activeHandle]);

  const isSelf = currentUser.handle.toLowerCase() === activeHandle.toLowerCase();

  const handleSwitchUser = (newHandle: string) => {
    setCurrentUserHandle(newHandle);
    const updatedUser = getCurrentUser();
    setCurrentUser(updatedUser);
    setActiveHandle(newHandle);
  };

  const handleFollowClick = () => {
    if (isSelf) return;
    const newState = toggleFollow(activeHandle);
    setFollowing(newState);
    setProfile(getProfile(activeHandle));
  };

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    const updated = updateProfile(activeHandle, {
      name: editName,
      bio: editBio,
      location: editLocation,
      website: editWebsite,
      avatar: editAvatar
    });
    setProfile(updated);
    setProfiles(getUserProfiles());
    setIsEditing(false);
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
  };

  // Get lists created by this profile
  const allHistory = getHistory();
  const userLists = allHistory.filter(item => {
    const author = (item.data as any).authorHandle;
    return author && author.toLowerCase() === activeHandle.toLowerCase();
  });

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      {/* User Switcher Toolbar for multi-user preview testing */}
      <div className="bg-slate-900 text-white p-4 rounded-2xl flex flex-wrap items-center justify-between gap-4 shadow-lg">
        <div className="flex items-center gap-2">
          <User className="w-4 h-4 text-purple-400" />
          <span className="text-xs font-bold text-slate-300">Active Logged-in User:</span>
          <span className="text-sm font-extrabold text-white bg-purple-600/60 px-2.5 py-1 rounded-lg border border-purple-400/30">
            {currentUser.name} (@{currentUser.handle})
          </span>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs text-slate-400">Switch Persona:</span>
          <select
            value={currentUser.handle}
            onChange={(e) => handleSwitchUser(e.target.value)}
            className="bg-slate-800 text-white text-xs font-bold px-3 py-1.5 rounded-lg border border-slate-700 focus:ring-2 focus:ring-purple-400 cursor-pointer"
          >
            {profiles.map(p => (
              <option key={p.handle} value={p.handle}>
                {p.name} (@{p.handle})
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Main Profile Card Header */}
      {profile && (
        <div className="bg-white rounded-3xl shadow-lg border border-slate-200 overflow-hidden">
          <div className="h-32 bg-gradient-to-r from-purple-600 via-indigo-600 to-blue-600 relative" />
          
          <div className="p-8 pt-0 relative">
            <div className="flex flex-wrap items-end justify-between gap-4 -mt-16 mb-6">
              <div className="relative">
                <img
                  src={profile.avatar}
                  alt={profile.name}
                  className="w-28 h-28 rounded-full object-cover border-4 border-white shadow-xl bg-white"
                />
              </div>

              <div className="flex items-center gap-3">
                {isSelf ? (
                  <button
                    onClick={() => setIsEditing(!isEditing)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold bg-slate-100 hover:bg-slate-200 text-slate-800 transition-colors border border-slate-200 shadow-2xs"
                  >
                    <Edit3 className="w-3.5 h-3.5" />
                    {isEditing ? 'Cancel Edit' : 'Edit Profile'}
                  </button>
                ) : (
                  <button
                    onClick={handleFollowClick}
                    className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-extrabold transition-all shadow-md ${
                      following
                        ? 'bg-slate-200 text-slate-800 hover:bg-slate-300'
                        : 'bg-indigo-600 text-white hover:bg-indigo-700'
                    }`}
                  >
                    {following ? (
                      <>
                        <UserCheck className="w-4 h-4" />
                        <span>Following</span>
                      </>
                    ) : (
                      <>
                        <UserPlus className="w-4 h-4" />
                        <span>Follow</span>
                      </>
                    )}
                  </button>
                )}
              </div>
            </div>

            {/* Profile Info */}
            <div className="space-y-4">
              <div>
                <div className="flex items-center gap-2">
                  <h1 className="text-2xl font-black text-slate-900">{profile.name}</h1>
                  {profile.verified && <CheckCircle2 className="w-5 h-5 text-indigo-600" />}
                </div>
                <p className="text-sm text-slate-500 font-medium">@{profile.handle}</p>
              </div>

              <p className="text-slate-700 text-sm leading-relaxed max-w-3xl">
                {profile.bio}
              </p>

              {/* Badges & Meta */}
              <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500 pt-2">
                {profile.location && (
                  <span className="inline-flex items-center gap-1 text-slate-600">
                    <MapPin className="w-3.5 h-3.5 text-slate-400" />
                    {profile.location}
                  </span>
                )}
                {profile.website && (
                  <a
                    href={profile.website}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-indigo-600 hover:underline font-medium"
                  >
                    <Globe className="w-3.5 h-3.5" />
                    {profile.website.replace('https://', '')}
                  </a>
                )}
              </div>

              {/* Badges List */}
              {profile.badges && profile.badges.length > 0 && (
                <div className="flex flex-wrap gap-2 pt-1">
                  {profile.badges.map(b => (
                    <span
                      key={b}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-extrabold bg-purple-50 text-purple-700 border border-purple-200/80"
                    >
                      <Award className="w-3 h-3" />
                      {b}
                    </span>
                  ))}
                </div>
              )}

              {/* Follower Stats */}
              <div className="flex gap-6 pt-2 border-t border-slate-100 text-sm">
                <div>
                  <strong className="text-slate-900 font-black text-base">{profile.followersCount}</strong>
                  <span className="text-slate-500 font-medium ml-1.5">Followers</span>
                </div>
                <div>
                  <strong className="text-slate-900 font-black text-base">{profile.followingCount}</strong>
                  <span className="text-slate-500 font-medium ml-1.5">Following</span>
                </div>
                <div>
                  <strong className="text-slate-900 font-black text-base">{userLists.length}</strong>
                  <span className="text-slate-500 font-medium ml-1.5">Curated Lists</span>
                </div>
              </div>
            </div>

            {/* Profile Edit Form */}
            {isEditing && (
              <form onSubmit={handleSaveProfile} className="mt-6 p-6 bg-slate-50 rounded-2xl border border-slate-200 space-y-4 animate-fade-in">
                <h3 className="font-bold text-slate-900 text-base flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-purple-600" />
                  Edit Profile Information
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1">Display Name</label>
                    <input
                      type="text"
                      value={editName}
                      onChange={(e) => setEditName(e.target.value)}
                      className="block w-full rounded-lg border-slate-300 p-2.5 text-sm border bg-white"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1">Avatar Image URL</label>
                    <input
                      type="text"
                      value={editAvatar}
                      onChange={(e) => setEditAvatar(e.target.value)}
                      className="block w-full rounded-lg border-slate-300 p-2.5 text-sm border bg-white"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1">Location</label>
                    <input
                      type="text"
                      value={editLocation}
                      onChange={(e) => setEditLocation(e.target.value)}
                      className="block w-full rounded-lg border-slate-300 p-2.5 text-sm border bg-white"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1">Website URL</label>
                    <input
                      type="text"
                      value={editWebsite}
                      onChange={(e) => setEditWebsite(e.target.value)}
                      className="block w-full rounded-lg border-slate-300 p-2.5 text-sm border bg-white"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1">Bio</label>
                  <textarea
                    rows={3}
                    value={editBio}
                    onChange={(e) => setEditBio(e.target.value)}
                    className="block w-full rounded-lg border-slate-300 p-2.5 text-sm border bg-white"
                  />
                </div>

                <div className="flex justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setIsEditing(false)}
                    className="px-4 py-2 rounded-lg text-xs font-bold bg-slate-200 text-slate-700 hover:bg-slate-300"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 rounded-lg text-xs font-bold bg-purple-600 text-white hover:bg-purple-700 shadow-2xs"
                  >
                    Save Changes
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}

      {/* User's Created Lists Section */}
      <div className="space-y-6">
        <div className="flex items-center justify-between border-b border-slate-200 pb-4">
          <h2 className="text-xl font-extrabold text-slate-900 flex items-center gap-2">
            <Layers className="w-5 h-5 text-purple-600" />
            <span>Curations by {profile?.name}</span>
            <span className="text-xs bg-purple-100 text-purple-800 font-extrabold px-2.5 py-0.5 rounded-full">
              {userLists.length}
            </span>
          </h2>
        </div>

        {userLists.length === 0 ? (
          <div className="bg-white rounded-2xl p-12 text-center border border-slate-200">
            <p className="text-slate-400 text-sm font-medium">This curator has not generated any public lists yet.</p>
          </div>
        ) : (
          <div className="space-y-6">
            {userLists.map(item => {
              if (item.type === 'BOARD') {
                const b = item.data as OptimizedBoard;
                return (
                  <div key={item.id} className="bg-white rounded-2xl p-6 shadow-md border border-slate-200 space-y-4">
                    <div className="flex justify-between items-start gap-4">
                      <div>
                        <span className="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold bg-purple-100 text-purple-800 uppercase">
                          Full Board
                        </span>
                        <h3 className="text-xl font-bold text-slate-900 mt-2">{b.title}</h3>
                        <p className="text-slate-600 text-sm mt-1">{b.description}</p>
                      </div>

                      <button
                        onClick={() => copyToClipboard(`${b.title}\n\n${b.description}`)}
                        className="text-xs bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold px-3 py-1.5 rounded-lg transition-colors flex items-center gap-1 shrink-0"
                      >
                        <Copy className="w-3.5 h-3.5" /> Copy
                      </button>
                    </div>

                    <div className="divide-y divide-slate-100 bg-slate-50/60 p-4 rounded-xl border border-slate-200/80">
                      {b.sections?.map((sec, sIdx) => (
                        <div key={sIdx} className="pt-3 first:pt-0">
                          <h4 className="text-xs font-black uppercase text-slate-800 mb-1">{sec.sectionTitle}</h4>
                          <div className="space-y-2 mt-2">
                            {sec.items?.map((it, iIdx) => (
                              <div key={iIdx} className="bg-white p-3 rounded-lg border border-slate-200 text-xs">
                                <span className="font-bold text-slate-900">{it.productName}</span>
                                <p className="text-slate-600 mt-1 leading-relaxed">{it.note}</p>
                              </div>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>

                    <InteractionSection targetId={item.id} />
                  </div>
                );
              } else {
                const p = item.data as OptimizedPin;
                return (
                  <div key={item.id} className="bg-white rounded-2xl p-6 shadow-md border border-slate-200 space-y-4">
                    <div className="flex justify-between items-start gap-4">
                      <div>
                        <span className="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold bg-indigo-100 text-indigo-800 uppercase">
                          Single Link
                        </span>
                        <h3 className="text-xl font-bold text-slate-900 mt-2">{p.productName}</h3>
                      </div>
                      <button
                        onClick={() => copyToClipboard(`${p.productName}\n\n${p.note}`)}
                        className="text-xs bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold px-3 py-1.5 rounded-lg transition-colors flex items-center gap-1 shrink-0"
                      >
                        <Copy className="w-3.5 h-3.5" /> Copy
                      </button>
                    </div>

                    <div className="bg-amber-50/50 p-4 rounded-xl border border-amber-200/60 text-slate-800 text-sm leading-relaxed">
                      "{p.note}"
                    </div>

                    <InteractionSection targetId={item.id} />
                  </div>
                );
              }
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default UserProfileView;
