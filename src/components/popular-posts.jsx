import { motion } from 'framer-motion'
import { Heart, MessageCircle, Share2, Bookmark, MoreHorizontal, Flame } from 'lucide-react'

const posts = [
  {
    id: 1,
    author: 'TacticsKing',
    avatar: 'TK',
    time: '2h ago',
    content: "Guardiola's false 9 system changed football forever. The way Messi operated in that role against Real Madrid was pure art. Who do you think could replicate it today?",
    likes: 3420,
    comments: 189,
    shares: 56,
    isPoll: false,
    hasImage: false,
  },
  {
    id: 2,
    author: 'FootballStats',
    avatar: 'FS',
    time: '4h ago',
    content: 'Jude Bellingham in his first La Liga season:',
    stats: [
      { label: 'Goals', value: 23 },
      { label: 'Assists', value: 14 },
      { label: 'MOTM', value: 18 },
    ],
    likes: 8921,
    comments: 567,
    shares: 234,
    isPoll: false,
    hasImage: false,
  },
  {
    id: 3,
    author: 'MemeFC',
    avatar: 'MF',
    time: '6h ago',
    content: 'POV: You told your friend Kylian Mbappé isn\'t a generational talent',
    likes: 12400,
    comments: 892,
    shares: 1203,
    isPoll: false,
    isMeme: true,
  },
  {
    id: 4,
    author: 'PollMaster',
    avatar: 'PM',
    time: '8h ago',
    content: 'Best right-back in the world right now?',
    poll: [
      { option: 'Trent Alexander-Arnold', votes: 34 },
      { option: 'Achraf Hakimi', votes: 28 },
      { option: 'Kyle Walker', votes: 21 },
      { option: 'Dani Carvajal', votes: 17 },
    ],
    totalVotes: 45892,
    likes: 2341,
    comments: 423,
    shares: 89,
    isPoll: true,
  },
]

export function PopularPosts() {
  return (
    <section className="py-16 lg:py-24 px-4 sm:px-6 lg:px-8 bg-muted/30">
      <div className="max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold">
            Popular Takes
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Hot opinions and viral moments from the community
          </p>
        </motion.div>

        <div className="space-y-4">
          {posts.map((post, index) => (
            <motion.article
              key={post.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-card rounded-3xl border border-border p-5 sm:p-6"
            >
              {/* Header */}
              <div className="flex items-start gap-3 mb-4">
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-gradient-to-br from-accent to-accent/60 flex items-center justify-center text-sm font-bold text-foreground">
                  {post.avatar}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="font-semibold truncate">@{post.author}</span>
                    {post.likes > 5000 && (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-orange-500/20 text-orange-500 text-xs font-medium rounded-full">
                        <Flame className="w-3 h-3" />
                        Hot
                      </span>
                    )}
                  </div>
                  <span className="text-sm text-muted-foreground">{post.time}</span>
                </div>
                <button className="w-8 h-8 rounded-full hover:bg-muted flex items-center justify-center text-muted-foreground">
                  <MoreHorizontal className="w-4 h-4" />
                </button>
              </div>

              {/* Content */}
              <p className="text-foreground mb-4">{post.content}</p>

              {/* Stats Display */}
              {post.stats && (
                <div className="grid grid-cols-3 gap-3 mb-4">
                  {post.stats.map((stat) => (
                    <div key={stat.label} className="bg-muted/50 rounded-2xl p-4 text-center">
                      <div className="text-2xl sm:text-3xl font-bold">{stat.value}</div>
                      <div className="text-sm text-muted-foreground">{stat.label}</div>
                    </div>
                  ))}
                </div>
              )}

              {/* Meme Placeholder */}
              {post.isMeme && (
                <div className="bg-muted rounded-2xl aspect-video mb-4 flex items-center justify-center">
                  <span className="text-4xl">😭</span>
                </div>
              )}

              {/* Poll */}
              {post.isPoll && post.poll && (
                <div className="space-y-2 mb-4">
                  {post.poll.map((item) => (
                    <button
                      key={item.option}
                      className="w-full bg-muted/50 hover:bg-muted rounded-xl p-3 text-left relative overflow-hidden transition-colors"
                    >
                      <div
                        className="absolute inset-y-0 left-0 bg-accent/20 rounded-xl"
                        style={{ width: `${item.votes}%` }}
                      />
                      <div className="relative flex items-center justify-between">
                        <span className="font-medium">{item.option}</span>
                        <span className="text-sm font-semibold">{item.votes}%</span>
                      </div>
                    </button>
                  ))}
                  <p className="text-sm text-muted-foreground pt-1">
                    {post.totalVotes?.toLocaleString()} votes
                  </p>
                </div>
              )}

              {/* Actions */}
              <div className="flex items-center justify-between pt-4 border-t border-border">
                <div className="flex items-center gap-1 sm:gap-4">
                  <button className="flex items-center gap-1.5 text-muted-foreground hover:text-red-500 transition-colors">
                    <Heart className="w-5 h-5" />
                    <span className="text-sm font-medium">{(post.likes / 1000).toFixed(1)}K</span>
                  </button>
                  <button className="flex items-center gap-1.5 text-muted-foreground hover:text-accent transition-colors">
                    <MessageCircle className="w-5 h-5" />
                    <span className="text-sm font-medium">{post.comments}</span>
                  </button>
                  <button className="flex items-center gap-1.5 text-muted-foreground hover:text-green-500 transition-colors">
                    <Share2 className="w-5 h-5" />
                    <span className="text-sm font-medium hidden sm:inline">{post.shares}</span>
                  </button>
                </div>
                <button className="text-muted-foreground hover:text-accent transition-colors">
                  <Bookmark className="w-5 h-5" />
                </button>
              </div>
            </motion.article>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-8 text-center"
        >
          <button className="px-8 py-3 bg-card text-foreground rounded-2xl font-semibold border border-border hover:bg-muted transition-colors">
            Load More Posts
          </button>
        </motion.div>
      </div>
    </section>
  )
}
