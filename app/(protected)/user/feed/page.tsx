const posts = [
  {
    user: "Paul",
    content: "Anyone available for doubles tomorrow?",
  },
  {
    user: "Jake",
    content: "Tournament this Saturday at Smash Arena 🔥",
  },
];

export default function FeedPage() {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">
        Community Feed
      </h1>

      <div className="space-y-5">
        {posts.map((post, index) => (
          <div
            key={index}
            className="bg-white rounded-3xl border border-gray-100 p-6 shadow-sm"
          >
            <div className="flex items-center gap-3 mb-3">
              
              <div className="w-12 h-12 rounded-full bg-black text-white flex items-center justify-center font-bold">
                {post.user.charAt(0)}
              </div>

              <div>
                <h2 className="font-semibold">
                  {post.user}
                </h2>

                <p className="text-sm text-gray-400">
                  2 hours ago
                </p>
              </div>
            </div>

            <p className="text-gray-700">
              {post.content}
            </p>

            <div className="flex gap-6 mt-5 text-sm text-gray-500">
              <button>👍 Like</button>
              <button>💬 Comment</button>
              <button>📤 Share</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}