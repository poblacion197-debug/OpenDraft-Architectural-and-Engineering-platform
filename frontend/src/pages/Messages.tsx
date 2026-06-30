import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { apiClient } from '../api/client';
import { Send, MessageSquare } from 'lucide-react';

export default function Messages() {
  const { user } = useAuth();
  const [conversations, setConversations] = useState<any[]>([]);
  const [activeConv, setActiveConv] = useState<any>(null);
  const [newMessage, setNewMessage] = useState('');

  useEffect(() => {
    fetchConversations();
  }, []);

  const fetchConversations = async () => {
    try {
      const res = await apiClient.get('conversations/');
      setConversations(res.data);
    } catch (e) {
      console.error(e);
    }
  };

  const selectConversation = async (convId: number) => {
    try {
      const res = await apiClient.get(`conversations/${convId}/`);
      setActiveConv(res.data);
    } catch (e) {
      console.error(e);
    }
  };

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMessage.trim() || !activeConv) return;
    try {
      await apiClient.post(`conversations/${activeConv.id}/send_message/`, { text: newMessage });
      setNewMessage('');
      selectConversation(activeConv.id); // Refresh active conversation
      fetchConversations(); // Refresh list to get new latest message
    } catch (e) {
      console.error(e);
    }
  };

  const getOtherParticipantName = (conv: any) => {
    return conv.participants_names?.find((name: string) => name !== user?.username) || 'Unknown';
  };

  return (
    <div className="flex h-[calc(100vh-3.5rem)] md:h-screen overflow-hidden pt-4 pb-4 md:pr-4">
      <div className="flex w-full h-[calc(100vh-2rem)] glass-panel overflow-hidden mt-2">
        {/* Left pane: Conversations List */}
        <div className={`w-full md:w-80 border-r border-[#262626] flex-col ${activeConv ? 'hidden md:flex' : 'flex'}`}>
          <div className="p-4 border-b border-[var(--card-border)]">
            <h2 className="text-xl font-bold">{user?.username}'s Messages</h2>
          </div>
          <div className="flex-1 overflow-y-auto">
            {conversations.length === 0 ? (
              <p className="p-4 opacity-50 text-sm">No conversations yet.</p>
            ) : (
              conversations.map(conv => (
                <button
                  key={conv.id}
                  onClick={() => selectConversation(conv.id)}
                  className={`w-full text-left p-4 hover:bg-[var(--card-bg)] transition-colors border-b border-[var(--card-border)] flex items-center gap-3 ${activeConv?.id === conv.id ? 'bg-[var(--card-bg)]' : ''}`}
                >
                  <div className="w-10 h-10 rounded-full bg-[var(--card-border)] flex-shrink-0"></div>
                  <div className="overflow-hidden">
                    <p className="font-semibold truncate">{getOtherParticipantName(conv)}</p>
                    <p className="text-xs opacity-60 truncate">
                      {conv.messages && conv.messages.length > 0 
                        ? conv.messages[conv.messages.length - 1].text 
                        : 'New conversation'}
                    </p>
                  </div>
                </button>
              ))
            )}
          </div>
        </div>

        {/* Active Conversation */}
        <div className={`flex-1 flex-col relative ${!activeConv ? 'hidden md:flex' : 'flex'}`}>
          {activeConv ? (
            <>
              <div className="p-4 border-b border-[#262626] flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <button className="md:hidden mr-2 font-bold opacity-70" onClick={() => setActiveConv(null)}>←</button>
                  <div className="w-10 h-10 rounded-full bg-[var(--card-border)]"></div>
                  <p className="font-bold text-lg">{getOtherParticipantName(activeConv)}</p>
                </div>
              </div>
              <div className="flex-1 p-6 overflow-y-auto space-y-4">
                {activeConv.messages?.map((msg: any) => {
                  const isMine = msg.sender === user?.pk;
                  return (
                    <div key={msg.id} className={`flex ${isMine ? 'justify-end' : 'justify-start'}`}>
                      <div className={`max-w-[70%] p-3 rounded-2xl ${isMine ? 'bg-blue-600 text-white rounded-tr-sm' : 'bg-[var(--card-bg)] border border-[var(--card-border)] rounded-tl-sm'}`}>
                        <p className="text-sm">{msg.text}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
              <div className="p-4 border-t border-[var(--card-border)]">
                <form onSubmit={handleSendMessage} className="flex gap-2">
                  <input
                    type="text"
                    value={newMessage}
                    onChange={e => setNewMessage(e.target.value)}
                    placeholder="Message..."
                    className="flex-1 bg-[var(--background)] border border-[var(--card-border)] rounded-full px-4 py-2 focus:outline-none focus:border-[var(--foreground)]"
                  />
                  <button type="submit" disabled={!newMessage.trim()} className="bg-[var(--foreground)] text-[var(--background)] p-2 rounded-full disabled:opacity-50 transition-transform hover:scale-105">
                    <Send className="w-5 h-5" />
                  </button>
                </form>
              </div>
            </>
          ) : (
            <div className="flex-1 flex items-center justify-center flex-col opacity-60">
              <MessageSquare className="w-16 h-16 mb-4 opacity-50" />
              <p className="text-lg">Your Messages</p>
              <p className="text-sm">Select a conversation or start a new one.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
