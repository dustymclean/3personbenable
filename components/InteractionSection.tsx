import React, { useState, useEffect } from 'react';
import { getComments, addComment, deleteComment, getReactions, toggleReaction, getCurrentUser } from '../services/storageService';
import { Comment, ReactionMap } from '../types';
import { Heart, Flame, ThumbsUp, Lightbulb, Award, MessageSquare, Send, Trash2 } from 'lucide-react';

interface InteractionSectionProps {
  targetId: string;
  title?: string;
  compact?: boolean;
}

const EMOJI_ICONS: { [key: string]: { icon: React.ReactNode; label: string; color: string } } = {
  '🔥': { icon: <Flame className="w-4 h-4" />, label: 'Fire', color: 'text-amber-500 bg-amber-50 border-amber-200' },
  '❤️': { icon: <Heart className="w-4 h-4" />, label: 'Love', color: 'text-rose-500 bg-rose-50 border-rose-200' },
  '👍': { icon: <ThumbsUp className="w-4 h-4" />, label: 'Like', color: 'text-blue-500 bg-blue-50 border-blue-200' },
  '💡': { icon: <Lightbulb className="w-4 h-4" />, label: 'Smart', color: 'text-yellow-500 bg-yellow-50 border-yellow-200' },
  '👏': { icon: <Award className="w-4 h-4" />, label: 'Bravo', color: 'text-emerald-500 bg-emerald-50 border-emerald-200' }
};

export const InteractionSection: React.FC<InteractionSectionProps> = ({ targetId, compact = false }) => {
  const [comments, setComments] = useState<Comment[]>([]);
  const [reactions, setReactions] = useState<ReactionMap>({});
  const [newCommentText, setNewCommentText] = useState('');
  const [showComments, setShowComments] = useState(!compact);
  const currentUser = getCurrentUser();

  useEffect(() => {
    setComments(getComments(targetId));
    setReactions(getReactions(targetId));
  }, [targetId]);

  const handleToggleReaction = (emoji: string) => {
    const updated = toggleReaction(targetId, emoji);
    setReactions({ ...updated });
  };

  const handleAddComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCommentText.trim()) return;
    const created = addComment(targetId, newCommentText.trim());
    setComments([created, ...comments]);
    setNewCommentText('');
  };

  const handleDeleteComment = (id: string) => {
    deleteComment(id);
    setComments(comments.filter(c => c.id !== id));
  };

  const totalReactionsCount = Object.values(reactions).reduce((acc, users) => acc + (users?.length || 0), 0);

  return (
    <div className="bg-slate-50/80 rounded-xl p-5 border border-slate-200/80 mt-6 space-y-4">
      {/* Reactions Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-200">
        <div className="flex items-center gap-1.5 flex-wrap">
          {Object.entries(EMOJI_ICONS).map(([emoji, config]) => {
            const userList = reactions[emoji] || [];
            const hasReacted = userList.includes(currentUser.handle);
            const count = userList.length;

            return (
              <button
                key={emoji}
                onClick={() => handleToggleReaction(emoji)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border transition-all duration-200 ${
                  hasReacted
                    ? `${config.color} ring-2 ring-indigo-400/30 scale-105 shadow-xs`
                    : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-100 hover:border-slate-300'
                }`}
                title={`${config.label}: ${count} reactions`}
              >
                <span>{emoji}</span>
                <span className="font-bold">{count}</span>
              </button>
            );
          })}
        </div>

        <button
          onClick={() => setShowComments(!showComments)}
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-semibold text-slate-700 bg-white border border-slate-200 hover:bg-slate-100 transition-colors shadow-2xs"
        >
          <MessageSquare className="w-4 h-4 text-indigo-600" />
          <span>{comments.length} Comments</span>
          {totalReactionsCount > 0 && (
            <span className="text-[10px] bg-indigo-50 text-indigo-700 px-1.5 py-0.5 rounded-full font-bold ml-1">
              {totalReactionsCount} reactions
            </span>
          )}
        </button>
      </div>

      {/* Comment Section Expansion */}
      {showComments && (
        <div className="space-y-4 pt-1 animate-fade-in">
          {/* Comment Form */}
          <form onSubmit={handleAddComment} className="flex items-start gap-3">
            <img
              src={currentUser.avatar}
              alt={currentUser.name}
              className="w-8 h-8 rounded-full border border-slate-200 object-cover shrink-0 mt-0.5"
            />
            <div className="flex-1 flex gap-2">
              <input
                type="text"
                value={newCommentText}
                onChange={(e) => setNewCommentText(e.target.value)}
                placeholder={`Comment as ${currentUser.name}...`}
                className="flex-1 block w-full rounded-lg border-slate-300 bg-white text-slate-800 text-sm p-2.5 border focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 shadow-2xs"
              />
              <button
                type="submit"
                disabled={!newCommentText.trim()}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-700 disabled:opacity-40 transition-colors shrink-0 shadow-2xs"
              >
                <Send className="w-3.5 h-3.5" />
                Post
              </button>
            </div>
          </form>

          {/* Comments List */}
          {comments.length === 0 ? (
            <p className="text-xs text-slate-400 italic text-center py-2">
              No comments yet. Be the first to start the discussion!
            </p>
          ) : (
            <div className="space-y-3 pt-2">
              {comments.map((comment) => {
                const isOwn = comment.userHandle.toLowerCase() === currentUser.handle.toLowerCase();
                return (
                  <div key={comment.id} className="flex items-start gap-3 group bg-white p-3 rounded-lg border border-slate-100 shadow-2xs">
                    <img
                      src={comment.userAvatar}
                      alt={comment.userName}
                      className="w-7 h-7 rounded-full object-cover shrink-0 border border-slate-200"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-1.5">
                          <span className="text-xs font-bold text-slate-900">{comment.userName}</span>
                          <span className="text-[10px] text-slate-400 font-medium">@{comment.userHandle}</span>
                          <span className="text-[10px] text-slate-300">•</span>
                          <span className="text-[10px] text-slate-400">{new Date(comment.createdAt).toLocaleDateString()}</span>
                        </div>
                        {isOwn && (
                          <button
                            onClick={() => handleDeleteComment(comment.id)}
                            className="text-slate-300 hover:text-rose-600 opacity-0 group-hover:opacity-100 transition-opacity p-1"
                            title="Delete comment"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>
                      <p className="text-xs text-slate-700 mt-1 leading-relaxed whitespace-pre-wrap">{comment.content}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default InteractionSection;
