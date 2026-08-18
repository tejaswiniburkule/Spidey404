const views = {
  profile: () => `
    <div class="w-full max-w-[800px] mx-auto h-full flex flex-col pt-8 overflow-y-auto no-scrollbar">
      <!-- Banner -->
      <div class="w-full h-48 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 rounded-t-3xl relative overflow-hidden">
        <div class="absolute inset-0 bg-black/20"></div>
        <img src="https://i.pinimg.com/originals/a0/04/ea/a004eaa1f0744e8bc05973b1842e2b34.png" class="absolute -right-4 -top-8 h-48 opacity-80 pointer-events-none drop-shadow-[0_0_15px_rgba(255,0,0,0.8)]" />
      </div>
      
      <!-- Profile Info -->
      <div class="bg-[#111111] border border-[#1f1f22] border-t-0 rounded-b-3xl p-8 relative mb-8">
        <div class="absolute -top-16 left-8 p-1.5 bg-[#111111] rounded-full">
          <div class="w-28 h-28 rounded-full bg-purple-500 border-4 border-[#111111] flex items-center justify-center font-bold text-white text-4xl shadow-xl overflow-hidden relative">
            <img id="profile-avatar" src="" class="w-full h-full object-cover hidden" />
            <span id="profile-initial"></span>
            <img src="https://freepngimg.com/thumb/spiderman/35472-1-spiderman-transparent-background-thumb.png" class="absolute bottom-0 right-0 w-16 opacity-70 pointer-events-none" />
          </div>
        </div>
        
        <div class="flex justify-end gap-3 mb-4">
          <button onclick="openEditProfile()" class="bg-[#194047] hover:bg-[#205159] text-teal-300 px-5 py-2 rounded-xl text-sm font-semibold transition-colors border border-teal-500/30 shadow-[0_0_15px_rgba(45,212,191,0.2)]">Edit Profile</button>
          <button class="bg-[#1a1a1c] hover:bg-[#262626] text-white px-4 py-2 rounded-xl text-sm font-semibold transition-colors border border-gray-700"><i data-lucide="share" class="w-4 h-4"></i></button>
        </div>
        
        <div class="mt-2">
          <h1 class="text-3xl font-display font-bold text-white flex items-center gap-2">
            <span id="profile-name">Loading...</span>
            <i data-lucide="badge-check" class="w-6 h-6 text-blue-500 fill-blue-500/20"></i>
          </h1>
          <p id="profile-handle" class="text-gray-400 font-medium">@loading</p>
        </div>
        
        <p id="profile-bio" class="text-gray-300 mt-5 leading-relaxed max-w-2xl whitespace-pre-wrap">
          Loading bio...
        </p>
        
        <div class="flex items-center gap-6 mt-6 pt-6 border-t border-[#1f1f22]">
          <div class="flex flex-col">
            <span class="text-xl font-bold text-white">42</span>
            <span class="text-xs text-gray-500 font-semibold uppercase tracking-wider">Posts</span>
          </div>
          <div class="flex flex-col">
            <span class="text-xl font-bold text-white">11.4k</span>
            <span class="text-xs text-gray-500 font-semibold uppercase tracking-wider">Followers</span>
          </div>
          <div class="flex flex-col">
            <span class="text-xl font-bold text-white">284</span>
            <span class="text-xs text-gray-500 font-semibold uppercase tracking-wider">Following</span>
          </div>
        </div>
      </div>
      
      <!-- Tabs & Content -->
      <div class="flex items-center gap-8 border-b border-[#1f1f22] mb-6">
        <button class="text-white border-b-2 border-blue-500 pb-3 text-sm font-semibold">Posts</button>
        <button class="text-gray-500 hover:text-gray-300 pb-3 text-sm font-semibold transition-colors">Replies</button>
        <button class="text-gray-500 hover:text-gray-300 pb-3 text-sm font-semibold transition-colors">Media</button>
        <button class="text-gray-500 hover:text-gray-300 pb-3 text-sm font-semibold transition-colors">Likes</button>
      </div>
      
      <div class="bg-[#111111] rounded-2xl p-8 border border-[#1f1f22] flex flex-col items-center justify-center text-center py-20 mb-10">
        <div class="w-16 h-16 bg-gray-800 rounded-full flex items-center justify-center mb-4">
          <i data-lucide="file-text" class="w-8 h-8 text-gray-500"></i>
        </div>
        <h3 class="text-lg font-bold text-white mb-2">No posts yet</h3>
        <p class="text-gray-400 text-sm max-w-sm">When you post something on Spidey404, it will show up here.</p>
        <button onclick="switchView('home')" class="mt-6 bg-[#2a7b88] text-white px-5 py-2 rounded-xl text-sm font-semibold transition-colors hover:bg-[#3498a5]">Write a Post</button>
      </div>
    </div>
  `,
  home: () => `
    <div class="w-full max-w-[700px] mx-auto h-full flex flex-col pt-8">
      <div class="px-4 mb-6 flex items-center gap-3 relative">
        <h1 class="text-2xl font-bold font-display text-white">c/home</h1>
        <img src="https://i.pinimg.com/originals/a0/04/ea/a004eaa1f0744e8bc05973b1842e2b34.png" class="absolute -left-10 top-0 h-16 pointer-events-none drop-shadow-[0_0_8px_rgba(255,0,0,0.5)]" />
      </div>
      <div class="bg-[#111111] rounded-2xl p-5 mb-8 border border-[#1f1f22]">
        <div class="flex gap-4">
          <div class="w-10 h-10 rounded-full bg-purple-500 flex items-center justify-center font-bold text-white shrink-0">T</div>
          <div class="flex-1">
            <textarea id="post-content" rows="2" class="w-full bg-transparent text-white placeholder-gray-500 resize-none outline-none text-sm" placeholder="What's on your mind? Type @ to tag users or communities"></textarea>
          </div>
        </div>
        <div class="flex items-center justify-between mt-4">
          <button class="flex items-center gap-2 text-gray-400 hover:text-white text-sm font-medium">
            <i data-lucide="paperclip" class="w-4 h-4"></i> Attach
          </button>
          <div class="flex items-center gap-4">
            <button class="text-gray-400 hover:text-white text-sm font-medium">Cancel</button>
            <button onclick="createPost()" class="bg-[#2a7b88] hover:bg-[#3498a5] text-white px-5 py-2 rounded-xl text-sm font-semibold flex items-center gap-2 transition-colors">
              <i data-lucide="send" class="w-4 h-4"></i> Post
            </button>
          </div>
        </div>
      </div>
      <div id="feed-container" class="flex flex-col gap-6 overflow-y-auto pb-20 no-scrollbar"></div>
    </div>
  `,
  communities: () => `
    <div class="w-full h-full flex flex-col pt-8 px-8 overflow-y-auto no-scrollbar">
      <div class="flex items-center justify-between mb-8">
        <div>
          <h1 class="text-2xl font-bold font-display text-white">c/communities</h1>
          <p class="text-gray-500 text-sm mt-1">Join discussions and connect with your peers.</p>
        </div>
        <div class="flex items-center gap-3">
          <span class="text-gray-400 text-sm"><i data-lucide="sliders-horizontal" class="w-4 h-4 inline"></i> Department:</span>
          <select class="bg-[#111] text-white border border-[#222] rounded-lg px-4 py-2 text-sm outline-none">
            <option>All Departments</option>
          </select>
        </div>
      </div>
      
      <div class="flex items-center justify-between mb-6">
        <h2 class="text-xl font-bold text-white">Student Development and Welfare (SDW)</h2>
        <button class="flex items-center gap-2 text-white bg-[#111] border border-[#222] hover:bg-[#222] px-4 py-2 rounded-lg text-sm font-semibold transition-colors">
          <i data-lucide="bell-ring" class="w-4 h-4"></i> Subscribe All
        </button>
      </div>

      <div class="grid grid-cols-2 gap-6 pb-20">
        <!-- Card 1 -->
        <div class="bg-[#111] rounded-2xl border border-[#222] overflow-hidden flex flex-col relative group cursor-pointer hover:border-gray-500 transition-colors">
          <div class="h-32 bg-gray-800 relative">
            <img src="https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=2070&auto=format&fit=crop" class="w-full h-full object-cover opacity-60 mix-blend-luminosity group-hover:mix-blend-normal transition-all" />
            <div class="absolute top-4 right-4 w-8 h-8 bg-black/50 backdrop-blur rounded-full flex items-center justify-center text-white"><i data-lucide="bell" class="w-4 h-4"></i></div>
            <div class="absolute -bottom-6 left-6 w-12 h-12 bg-white rounded-full p-1 border-4 border-[#111] flex items-center justify-center">
              <i data-lucide="cpu" class="text-black w-6 h-6"></i>
            </div>
          </div>
          <div class="pt-8 p-6 flex flex-col">
            <h3 class="text-white font-bold text-[15px]">Institution's Innovation Council - PCCOE</h3>
            <span class="text-gray-500 text-[12px] mb-2">@iicpccoe</span>
            <p class="text-gray-400 text-[13px] leading-relaxed line-clamp-2">Institution's Innovation Council at PCCOE fostering innovation, entrepreneurship and creative thinking.</p>
            <div class="mt-4 flex items-center gap-2 text-gray-500 text-[12px]">
              <i data-lucide="users" class="w-3.5 h-3.5"></i> 6 members
            </div>
          </div>
        </div>
        
        <!-- Card 2 -->
        <div class="bg-[#111] rounded-2xl border border-[#222] overflow-hidden flex flex-col relative group cursor-pointer hover:border-gray-500 transition-colors">
          <div class="h-32 bg-gray-800 relative">
            <img src="https://images.unsplash.com/photo-1531206715517-5c0ba140b2b8?q=80&w=2070&auto=format&fit=crop" class="w-full h-full object-cover opacity-60 mix-blend-luminosity group-hover:mix-blend-normal transition-all" />
            <div class="absolute top-4 right-4 w-8 h-8 bg-black/50 backdrop-blur rounded-full flex items-center justify-center text-white"><i data-lucide="bell" class="w-4 h-4"></i></div>
            <div class="absolute -bottom-6 left-6 w-12 h-12 bg-white rounded-full p-1 border-4 border-[#111] flex items-center justify-center">
              <i data-lucide="heart-handshake" class="text-green-500 w-6 h-6"></i>
            </div>
          </div>
          <div class="pt-8 p-6 flex flex-col">
            <h3 class="text-white font-bold text-[15px]">Institutional Social Responsibility - PCCOE</h3>
            <span class="text-gray-500 text-[12px] mb-2">@isrpccoe</span>
            <p class="text-gray-400 text-[13px] leading-relaxed line-clamp-2">Institutional Social Responsibility community at PCCOE promoting social welfare activities.</p>
            <div class="mt-4 flex items-center gap-2 text-gray-500 text-[12px]">
              <i data-lucide="users" class="w-3.5 h-3.5"></i> 1 members
            </div>
          </div>
        </div>
        
        <!-- Card 3 -->
        <div class="bg-[#111] rounded-2xl border border-[#222] overflow-hidden flex flex-col relative group cursor-pointer hover:border-gray-500 transition-colors">
          <div class="h-32 bg-gray-800 relative">
            <img src="https://images.unsplash.com/photo-1523726491678-be7012224422?q=80&w=2070&auto=format&fit=crop" class="w-full h-full object-cover opacity-60 mix-blend-luminosity group-hover:mix-blend-normal transition-all" />
            <div class="absolute top-4 right-4 w-8 h-8 bg-black/50 backdrop-blur rounded-full flex items-center justify-center text-white"><i data-lucide="bell" class="w-4 h-4"></i></div>
            <div class="absolute -bottom-6 left-6 w-12 h-12 bg-white rounded-full p-1 border-4 border-[#111] flex items-center justify-center">
              <i data-lucide="globe-2" class="text-blue-500 w-6 h-6"></i>
            </div>
          </div>
          <div class="pt-8 p-6 flex flex-col">
            <h3 class="text-white font-bold text-[15px]">International Relations Cell - PCCOE</h3>
            <span class="text-gray-500 text-[12px] mb-2">@ircpccoe</span>
            <p class="text-gray-400 text-[13px] leading-relaxed line-clamp-2">Institutional Research Cell community encouraging research culture and global outreach.</p>
            <div class="mt-4 flex items-center gap-2 text-gray-500 text-[12px]">
              <i data-lucide="users" class="w-3.5 h-3.5"></i> 0 members
            </div>
          </div>
        </div>

        <!-- Card 4 -->
        <div class="bg-[#111] rounded-2xl border border-[#222] overflow-hidden flex flex-col relative group cursor-pointer hover:border-gray-500 transition-colors">
          <div class="h-32 bg-gray-800 relative">
            <img src="https://images.unsplash.com/photo-1517048676732-d65bc937f952?q=80&w=2070&auto=format&fit=crop" class="w-full h-full object-cover opacity-60 mix-blend-luminosity group-hover:mix-blend-normal transition-all" />
            <div class="absolute top-4 right-4 w-8 h-8 bg-black/50 backdrop-blur rounded-full flex items-center justify-center text-white"><i data-lucide="bell" class="w-4 h-4"></i></div>
            <div class="absolute -bottom-6 left-6 w-12 h-12 bg-white rounded-full p-1 border-4 border-[#111] flex items-center justify-center">
              <i data-lucide="sun" class="text-red-500 w-6 h-6"></i>
            </div>
          </div>
          <div class="pt-8 p-6 flex flex-col">
            <h3 class="text-white font-bold text-[15px]">National Service Scheme - PCCOE</h3>
            <span class="text-gray-500 text-[12px] mb-2">@nsspccoe</span>
            <p class="text-gray-400 text-[13px] leading-relaxed line-clamp-2">National Service Scheme (NSS) community at PCCOE encouraging youth volunteering.</p>
            <div class="mt-4 flex items-center gap-2 text-gray-500 text-[12px]">
              <i data-lucide="users" class="w-3.5 h-3.5"></i> 1 members
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  connect: () => `
    <div class="w-full h-full flex flex-col pt-8 px-8 overflow-hidden">
      <div class="mb-6">
        <h1 class="text-2xl font-bold font-display text-white">c/connect</h1>
        <p class="text-gray-500 text-sm mt-1">Encrypted chats for cohort users.</p>
      </div>
      <div class="flex-1 flex gap-6 pb-6 overflow-hidden">
        
        <!-- Left Pane: Users list -->
        <div class="w-[300px] h-full bg-[#111] rounded-2xl border border-[#222] flex flex-col overflow-hidden shrink-0">
          <div class="p-4 border-b border-[#222]">
            <div class="relative">
              <i data-lucide="search" class="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500"></i>
              <input type="text" placeholder="Search" class="w-full bg-[#1a1a1c] text-white text-sm rounded-xl py-2 pl-9 pr-4 outline-none border border-[#222] focus:border-gray-500">
            </div>
          </div>
          <div class="flex-1 overflow-y-auto no-scrollbar p-4 flex flex-col gap-6">
            <div>
              <h4 class="text-[10px] font-bold text-gray-600 tracking-wider mb-3">RECENTS</h4>
              <span class="text-sm text-gray-500 italic">No users</span>
            </div>
            <div>
              <h4 class="text-[10px] font-bold text-gray-600 tracking-wider mb-3">FOLLOWERS</h4>
              <span class="text-sm text-gray-500 italic">No users</span>
            </div>
            <div>
              <h4 class="text-[10px] font-bold text-gray-600 tracking-wider mb-3">MEMBERS</h4>
              <div class="flex flex-col gap-4">
                <div class="flex items-center gap-3 cursor-pointer hover:bg-[#1a1a1c] p-2 -mx-2 rounded-xl transition-colors">
                  <div class="w-10 h-10 rounded-full bg-red-500 flex items-center justify-center font-bold">_</div>
                  <div class="flex flex-col">
                    <span class="text-[14px] text-white font-semibold">004_Aaryan_Bhujang</span>
                    <span class="text-[12px] text-gray-500">@aaryan23</span>
                  </div>
                </div>
                <div class="flex items-center gap-3 cursor-pointer hover:bg-[#1a1a1c] p-2 -mx-2 rounded-xl transition-colors">
                  <div class="w-10 h-10 rounded-full bg-orange-600 flex items-center justify-center font-bold">D</div>
                  <div class="flex flex-col">
                    <span class="text-[14px] text-white font-semibold">005_nisha Devatwal</span>
                    <span class="text-[12px] text-gray-500">@nisha24</span>
                  </div>
                </div>
                <div class="flex items-center gap-3 cursor-pointer hover:bg-[#1a1a1c] p-2 -mx-2 rounded-xl transition-colors">
                  <div class="w-10 h-10 rounded-full bg-red-600 flex items-center justify-center font-bold">_</div>
                  <div class="flex flex-col">
                    <span class="text-[14px] text-white font-semibold">005_Rudraksh_Charhate</span>
                    <span class="text-[12px] text-gray-500">@rudraksh23</span>
                  </div>
                </div>
                <div class="flex items-center gap-3 cursor-pointer hover:bg-[#1a1a1c] p-2 -mx-2 rounded-xl transition-colors">
                  <div class="w-10 h-10 rounded-full bg-blue-500 flex items-center justify-center font-bold">_</div>
                  <div class="flex flex-col">
                    <span class="text-[14px] text-white font-semibold">007_Aboli Jadhav</span>
                    <span class="text-[12px] text-gray-500">@aboli25</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Right Pane: Chat window empty state -->
        <div class="flex-1 h-full bg-[#111] rounded-2xl border border-[#222] flex flex-col items-center justify-center text-center p-8">
          <div class="w-16 h-16 rounded-full bg-blue-500/10 flex items-center justify-center text-blue-500 mb-4">
            <i data-lucide="shield-check" class="w-8 h-8"></i>
          </div>
          <h2 class="text-xl font-bold text-white mb-2">Start a secure conversation</h2>
          <p class="text-gray-500 text-[14px] max-w-sm">Pick any cohort user from the left to open an encrypted chat. Messages auto-disappear 30 seconds after read.</p>
        </div>

      </div>
    </div>
  `,
  xd: () => `
    <div class="w-full h-full flex flex-col items-center pt-16 px-8 overflow-y-auto no-scrollbar pb-20">
      <div class="flex flex-col items-center text-center mb-10">
        <div class="w-12 h-12 bg-blue-500 rounded-xl flex items-center justify-center mb-4">
          <i data-lucide="zap" class="w-6 h-6 text-white"></i>
        </div>
        <h1 class="text-2xl font-bold font-display text-white mb-2">cohort/XD</h1>
        <p class="text-gray-500 text-[15px]">Pick your vibe. We'll curate your feed.</p>
      </div>

      <div class="grid grid-cols-5 gap-4 max-w-3xl w-full mb-10" id="xd-grid">
        ${[
          {icon: 'smile', text: 'Memes', color: 'text-orange-500'},
          {icon: 'microscope', text: 'Science', color: 'text-purple-400'},
          {icon: 'cpu', text: 'Tech', color: 'text-blue-500'},
          {icon: 'graduation-cap', text: 'Education', color: 'text-green-500'},
          {icon: 'rocket', text: 'Startups', color: 'text-pink-500'},
          {icon: 'code', text: 'Code', color: 'text-cyan-400'},
          {icon: 'orbit', text: 'Space', color: 'text-indigo-400'},
          {icon: 'building-2', text: 'Campus', color: 'text-yellow-500'},
          {icon: 'activity', text: 'Fitness', color: 'text-red-500'},
          {icon: 'palette', text: 'Art', color: 'text-fuchsia-500'},
          {icon: 'film', text: 'Movies', color: 'text-teal-400'},
          {icon: 'music', text: 'Music', color: 'text-rose-400'},
          {icon: 'briefcase', text: 'Business', color: 'text-blue-400'},
          {icon: 'brain', text: 'Psych', color: 'text-purple-500'},
          {icon: 'newspaper', text: 'News', color: 'text-gray-300'},
          {icon: 'lightbulb', text: 'Facts', color: 'text-yellow-400'}
        ].map(item => `
          <div class="xd-card bg-[#111] hover:bg-[#1a1a1c] border border-[#222] rounded-2xl aspect-square flex flex-col items-center justify-center gap-3 cursor-pointer transition-all duration-300" onclick="this.classList.toggle('border-blue-500'); this.classList.toggle('bg-blue-500/10')">
            <i data-lucide="${item.icon}" class="w-6 h-6 ${item.color}"></i>
            <span class="text-white text-[12px] font-medium">${item.text}</span>
          </div>
        `).join('')}
      </div>

      <button class="bg-[#1a1a1c] text-gray-400 px-8 py-3 rounded-full font-semibold border border-[#333] hover:text-white transition-colors">
        Select at least one tag
      </button>
    </div>
  `,
  network: () => `
    <div class="w-full h-full flex flex-col pt-8 px-8 overflow-y-auto no-scrollbar pb-20">
      <div class="mb-8">
        <h1 class="text-2xl font-bold font-display text-white">c/network</h1>
        <p class="text-gray-500 text-sm mt-1">Discover, connect, and build your campus network.</p>
      </div>

      <!-- Top Cards -->
      <div class="grid grid-cols-4 gap-6 mb-12">
        <div class="bg-[#111] rounded-2xl border border-[#222] p-6 flex flex-col items-center justify-center gap-4 cursor-pointer hover:border-gray-500 transition-colors">
          <i data-lucide="users" class="w-10 h-10 text-orange-400"></i>
          <span class="text-white font-bold text-sm">Alumni Connect</span>
        </div>
        <div class="bg-[#111] rounded-2xl border border-[#222] p-6 flex flex-col items-center justify-center gap-4 cursor-pointer hover:border-gray-500 transition-colors">
          <i data-lucide="search" class="w-10 h-10 text-blue-400"></i>
          <span class="text-white font-bold text-sm">Discover Students</span>
        </div>
        <div class="bg-[#111] rounded-2xl border border-[#222] p-6 flex flex-col items-center justify-center gap-4 cursor-pointer hover:border-gray-500 transition-colors">
          <i data-lucide="link" class="w-10 h-10 text-purple-400"></i>
          <span class="text-white font-bold text-sm">Build Connections</span>
        </div>
        <div class="bg-[#111] rounded-2xl border border-[#222] p-6 flex flex-col items-center justify-center gap-4 cursor-pointer hover:border-gray-500 transition-colors">
          <i data-lucide="user-square" class="w-10 h-10 text-gray-300"></i>
          <span class="text-white font-bold text-sm">View Profiles</span>
        </div>
      </div>

      <div class="flex items-center justify-between mb-6">
        <h2 class="text-xl font-bold text-white">Students</h2>
        <i data-lucide="search" class="w-4 h-4 text-gray-500 cursor-pointer hover:text-white"></i>
      </div>

      <!-- Avatars Grid -->
      <div class="grid grid-cols-5 gap-y-10 gap-x-6">
        ${[
          {name: '@shravan24', color: 'bg-purple-600', letter: 'C'},
          {name: '@felina22', color: 'bg-teal-500', letter: 'F'},
          {name: '@arnav24', color: 'bg-blue-600', letter: 'A'},
          {name: '@gaurav25', color: 'bg-cyan-500', letter: 'G'},
          {name: '@rohada24', color: 'bg-emerald-500', letter: 'R'},
          {name: '@soham24', color: 'bg-teal-600', letter: 'S'},
          {name: '@neha25', color: 'bg-gray-700', letter: 'N'},
          {name: '@rohit22', color: 'bg-blue-700', letter: 'R'},
          {name: '@pratik24', color: 'bg-red-500', letter: 'P'}
        ].map(student => `
          <div class="flex flex-col items-center gap-3">
            <div class="w-24 h-24 rounded-full ${student.color} flex items-center justify-center text-4xl font-bold text-white shadow-lg">
              ${student.letter}
            </div>
            <span class="text-white text-[13px] font-semibold">${student.name}</span>
            <button class="bg-blue-600 hover:bg-blue-500 text-white text-[11px] font-bold px-5 py-1.5 rounded-full transition-colors w-24">Follow</button>
          </div>
        `).join('')}
      </div>
    </div>
  `,
  maps: () => `
    <div class="w-full h-full flex flex-col pt-8 px-8 overflow-hidden relative">
      <div class="absolute top-8 left-8 z-[1000] bg-white/90 backdrop-blur p-4 rounded-2xl shadow-xl border border-gray-100 w-[300px]">
        <h1 class="text-2xl font-bold font-display text-gray-900 flex items-center gap-2">
          <i data-lucide="map-pin" class="text-blue-500 w-6 h-6"></i> Spidey Map
        </h1>
        <p class="text-gray-500 text-sm mt-1 mb-3">See what's happening at PCCOE</p>
        <div class="flex gap-2">
          <input type="text" placeholder="Search friends..." class="w-full bg-gray-100 text-sm px-3 py-2 rounded-xl outline-none" />
        </div>
      </div>
      <div class="flex-1 w-full h-full rounded-2xl overflow-hidden shadow-2xl relative border-4 border-white">
        <div id="spidey-map" class="w-full h-full bg-gray-200"></div>
      </div>
    </div>
  `
};

window.switchView = function(viewName) {
  // Update sidebar active states
  document.querySelectorAll('nav a').forEach(el => {
    const isTarget = el.getAttribute('data-view') === viewName;
    
    if (isTarget) {
      el.className = 'flex items-center gap-4 px-4 py-3.5 bg-[#37b9a5] text-white rounded-2xl font-bold text-[17px] relative transition-all';
    } else {
      el.className = 'flex items-center gap-4 px-4 py-3.5 text-[#71717a] hover:text-white rounded-2xl font-semibold text-[17px] relative transition-all group';
    }
    
    // Preserve the notification badge on Communities if present
    if (el.getAttribute('data-view') === 'communities' && !el.querySelector('.bg-\\[\\#ff4a4a\\]')) {
      const iconWrap = el.querySelector('div.relative') || el;
      if (iconWrap === el) {
          el.innerHTML = `<div class="relative"><i data-lucide="users" class="w-6 h-6 stroke-[2.5]"></i><span class="absolute -top-1.5 -left-2.5 bg-[#ff4a4a] text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full border-2 border-[#0a0a0c]">99+</span></div> Communities`;
      }
    }
  });

  // Render view
  const mainContent = document.getElementById('main-content');
  mainContent.innerHTML = views[viewName]();
  
  // Initialize specific logic
  if (viewName === 'home') {
    if (typeof fetchPosts === 'function') fetchPosts();
  }
  
  // Re-init lucide icons for newly injected HTML
  if (window.lucide) {
    lucide.createIcons();
  }
  
  if (viewName === 'profile') {
    loadProfileData();
  }

  // Initialize map if navigating to maps view
  if (viewName === 'maps') {
    setTimeout(() => {
      // Destroy existing map if any
      if (window.spideyMap) {
        window.spideyMap.remove();
      }
      
      // PCCOE Coordinates
      const pccoeCoords = [18.6517, 73.7615];
      
      // Initialize Map
      window.spideyMap = L.map('spidey-map', {
        zoomControl: false,
        attributionControl: false
      }).setView(pccoeCoords, 16);
      
      // Use a colorful, clean basemap similar to Snapchat
      L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png', {
        maxZoom: 20
      }).addTo(window.spideyMap);
      
      // Add Spidey Avatar Marker
      const spideyIcon = L.icon({
        iconUrl: 'https://freepngimg.com/thumb/spiderman/35472-1-spiderman-transparent-background-thumb.png',
        iconSize: [70, 70],
        iconAnchor: [35, 70],
        popupAnchor: [0, -70]
      });
      
      const avatarMarker = L.marker(pccoeCoords, {icon: spideyIcon}).addTo(window.spideyMap);
      
      // Custom Popup styling for Snapchat vibe
      const popupContent = `
        <div class="text-center font-display">
          <h3 class="font-bold text-lg mb-1">PCCOE, Pune</h3>
          <p class="text-sm text-gray-500 mb-2">Pimpri Chinchwad College of Engineering</p>
          <div class="bg-blue-100 text-blue-700 text-xs font-bold px-2 py-1 rounded-full inline-block">Spidey404 HQ 🕸️</div>
        </div>
      `;
      avatarMarker.bindPopup(popupContent, {
        closeButton: false,
        className: 'snapchat-popup'
      }).openPopup();
      
      // Add some random user avatars around campus to simulate a social map
      const avatars = [
        { coords: [18.6525, 73.7620], color: 'bg-purple-500', name: 'Tejaswini' },
        { coords: [18.6510, 73.7605], color: 'bg-teal-500', name: 'Aboli' },
        { coords: [18.6520, 73.7600], color: 'bg-orange-500', name: 'Gaurav' }
      ];
      
      avatars.forEach(user => {
        const icon = L.divIcon({
          html: `<div class="w-10 h-10 rounded-full ${user.color} flex items-center justify-center font-bold text-white shadow-[0_4px_10px_rgba(0,0,0,0.3)] border-2 border-white">${user.name[0]}</div>`,
          className: '',
          iconSize: [40, 40],
          iconAnchor: [20, 20]
        });
        L.marker(user.coords, {icon: icon}).addTo(window.spideyMap);
      });

    }, 100);
  }
};

let currentProfile = {};

async function loadProfileData() {
  try {
    const res = await fetch('/api/profile');
    if (!res.ok) throw new Error('Failed to fetch profile');
    const profile = await res.json();
    currentProfile = profile;
    
    document.getElementById('profile-name').textContent = profile.name;
    document.getElementById('profile-handle').textContent = profile.handle;
    document.getElementById('profile-bio').textContent = profile.bio;
    
    const avatarEl = document.getElementById('profile-avatar');
    const initialEl = document.getElementById('profile-initial');
    
    if (profile.avatar_url) {
      avatarEl.src = profile.avatar_url;
      avatarEl.classList.remove('hidden');
      initialEl.classList.add('hidden');
    } else {
      avatarEl.classList.add('hidden');
      initialEl.classList.remove('hidden');
      initialEl.textContent = profile.name ? profile.name[0].toUpperCase() : 'U';
    }
  } catch (error) {
    console.error(error);
  }
}

window.openEditProfile = function() {
  let modal = document.getElementById('edit-profile-modal');
  if (!modal) {
    modal = document.createElement('div');
    modal.id = 'edit-profile-modal';
    modal.className = 'fixed inset-0 bg-black/60 backdrop-blur-sm z-[2000] flex items-center justify-center p-4';
    modal.innerHTML = `
      <div class="bg-[#18181b] border border-[#27272a] rounded-2xl w-full max-w-md overflow-hidden shadow-2xl transform transition-all">
        <div class="flex items-center justify-between p-5 border-b border-[#27272a]">
          <h2 class="text-xl font-bold text-white font-display">Edit Profile</h2>
          <button onclick="document.getElementById('edit-profile-modal').classList.add('hidden')" class="text-gray-400 hover:text-white transition-colors">
            <i data-lucide="x" class="w-5 h-5"></i>
          </button>
        </div>
        <form id="edit-profile-form" onsubmit="submitEditProfile(event)" class="p-5 flex flex-col gap-5">
          <div>
            <label class="block text-sm font-medium text-gray-400 mb-1.5">Profile Photo</label>
            <input type="file" id="edit-avatar" name="avatar" accept="image/*" class="w-full text-sm text-gray-300 file:mr-4 file:py-2.5 file:px-4 file:rounded-xl file:border-0 file:text-sm file:font-semibold file:bg-[#27272a] file:text-white hover:file:bg-[#3f3f46] file:transition-colors cursor-pointer bg-[#1f1f22] rounded-xl border border-[#27272a]" />
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-400 mb-1.5">Name</label>
            <input type="text" id="edit-name" name="name" required class="w-full bg-[#1f1f22] text-white border border-[#27272a] rounded-xl px-4 py-2.5 outline-none focus:border-blue-500 transition-colors" />
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-400 mb-1.5">Handle</label>
            <input type="text" id="edit-handle" name="handle" required class="w-full bg-[#1f1f22] text-white border border-[#27272a] rounded-xl px-4 py-2.5 outline-none focus:border-blue-500 transition-colors" />
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-400 mb-1.5">Bio</label>
            <textarea id="edit-bio" name="bio" rows="3" class="w-full bg-[#1f1f22] text-white border border-[#27272a] rounded-xl px-4 py-2.5 outline-none focus:border-blue-500 transition-colors resize-none"></textarea>
          </div>
          <div class="mt-2 flex justify-end gap-3">
            <button type="button" onclick="document.getElementById('edit-profile-modal').classList.add('hidden')" class="px-5 py-2.5 rounded-xl text-sm font-semibold text-gray-300 hover:text-white transition-colors">Cancel</button>
            <button type="submit" class="bg-blue-600 hover:bg-blue-500 text-white px-5 py-2.5 rounded-xl text-sm font-semibold transition-colors shadow-[0_0_15px_rgba(37,99,235,0.3)]">Save Changes</button>
          </div>
        </form>
      </div>
    `;
    document.body.appendChild(modal);
    if (window.lucide) window.lucide.createIcons();
  }
  
  // Populate form
  document.getElementById('edit-name').value = currentProfile.name || '';
  document.getElementById('edit-handle').value = currentProfile.handle || '';
  document.getElementById('edit-bio').value = currentProfile.bio || '';
  document.getElementById('edit-avatar').value = ''; // Reset file input
  
  modal.classList.remove('hidden');
};

window.submitEditProfile = async function(e) {
  e.preventDefault();
  
  const form = document.getElementById('edit-profile-form');
  const formData = new FormData(form);
  
  // Append current avatar_url so it doesn't overwrite if no new file is uploaded
  formData.append('avatar_url', currentProfile.avatar_url || '');

  try {
    const btn = form.querySelector('button[type="submit"]');
    btn.textContent = 'Saving...';
    btn.disabled = true;
    
    const res = await fetch('/api/profile', {
      method: 'POST',
      body: formData
    });
    
    if (!res.ok) throw new Error('Update failed');
    
    document.getElementById('edit-profile-modal').classList.add('hidden');
    await loadProfileData();
    
    btn.textContent = 'Save Changes';
    btn.disabled = false;
  } catch (err) {
    console.error(err);
    alert('Failed to save profile. Make sure the server is running!');
    const btn = form.querySelector('button[type="submit"]');
    btn.textContent = 'Save Changes';
    btn.disabled = false;
  }
};

window.fetchPosts = async function() {
  try {
    const res = await fetch('/api/posts');
    if (!res.ok) throw new Error('Failed to fetch posts');
    const posts = await res.json();
    
    const container = document.getElementById('feed-container');
    if (!container) return;
    
    if (posts.length === 0) {
      container.innerHTML = '<p class="text-gray-500 text-center py-10">No posts yet. Be the first!</p>';
      return;
    }
    
    container.innerHTML = posts.map(post => `
      <div class="bg-[#111111] rounded-2xl p-5 border border-[#1f1f22]">
        <div class="flex gap-4">
          <div class="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center font-bold text-white shrink-0 overflow-hidden">
            ${post.author_avatar && post.author_avatar.startsWith('http') ? `<img src="${post.author_avatar}" class="w-full h-full object-cover">` : (post.author_name ? post.author_name[0].toUpperCase() : 'U')}
          </div>
          <div class="flex-1">
            <div class="flex items-center gap-2 mb-1">
              <span class="text-white font-bold text-sm">${post.author_name}</span>
              <span class="text-gray-500 text-xs">${post.author_handle}</span>
              <span class="text-gray-600 text-xs ml-auto">${new Date(post.created_at).toLocaleString()}</span>
            </div>
            <p class="text-gray-300 text-sm leading-relaxed whitespace-pre-wrap">${post.content}</p>
            ${post.attachment_url ? `<a href="${post.attachment_url}" target="_blank" class="text-blue-500 text-sm mt-2 block break-all hover:underline">${post.attachment_url}</a>` : ''}
            
            <div class="flex items-center gap-6 mt-4 text-gray-500">
              <button class="flex items-center gap-1.5 hover:text-white transition-colors text-xs"><i data-lucide="message-square" class="w-4 h-4"></i> ${post.comments ? post.comments.length : 0}</button>
              <button class="flex items-center gap-1.5 hover:text-red-500 transition-colors text-xs"><i data-lucide="heart" class="w-4 h-4"></i> Like</button>
              <button class="flex items-center gap-1.5 hover:text-blue-500 transition-colors text-xs"><i data-lucide="share" class="w-4 h-4"></i> Share</button>
            </div>
            
            <!-- Comments Section -->
            ${post.comments && post.comments.length > 0 ? `
              <div class="mt-4 pt-4 border-t border-[#1f1f22] flex flex-col gap-3">
                ${post.comments.map(comment => `
                  <div class="flex gap-3">
                    <div class="w-6 h-6 rounded-full bg-gray-600 flex items-center justify-center font-bold text-white text-[10px] shrink-0 overflow-hidden">
                      ${comment.author_avatar && comment.author_avatar.startsWith('http') ? `<img src="${comment.author_avatar}" class="w-full h-full object-cover">` : (comment.author_name ? comment.author_name[0].toUpperCase() : 'U')}
                    </div>
                    <div class="flex-1">
                      <div class="bg-[#1a1a1c] p-3 rounded-2xl rounded-tl-none">
                        <div class="flex items-center gap-2 mb-1">
                          <span class="text-white font-bold text-[13px]">${comment.author_name}</span>
                          <span class="text-gray-500 text-[11px]">${comment.author_handle}</span>
                        </div>
                        <p class="text-gray-300 text-[13px]">${comment.content}</p>
                      </div>
                    </div>
                  </div>
                `).join('')}
              </div>
            ` : ''}
          </div>
        </div>
      </div>
    `).join('');
    
    if (window.lucide) window.lucide.createIcons();
    
  } catch (err) {
    console.error(err);
  }
};

window.createPost = async function() {
  const contentInput = document.getElementById('post-content');
  const content = contentInput.value.trim();
  
  if (!content) return;
  
  try {
    const btn = event.currentTarget;
    const origText = btn.innerHTML;
    btn.textContent = 'Posting...';
    btn.disabled = true;
    
    const res = await fetch('/api/posts', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ content: content })
    });
    
    if (!res.ok) throw new Error('Failed to post');
    
    contentInput.value = '';
    btn.innerHTML = origText;
    btn.disabled = false;
    
    // Refresh posts
    await fetchPosts();
    
  } catch (err) {
    console.error(err);
    alert('Failed to create post. Is the server running?');
    const btn = event.currentTarget;
    btn.innerHTML = '<i data-lucide="send" class="w-4 h-4"></i> Post';
    btn.disabled = false;
  }
};

// Initial load for home view
setTimeout(() => {
  if (document.getElementById('feed-container')) {
    fetchPosts();
  }
}, 500);
