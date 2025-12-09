import { Sparkles, ArrowUp, Paperclip, AudioWaveform, ChevronDown } from 'lucide-react'

function Home() {
  const features = [
    {
      image: 'https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=400&h=300&fit=crop',
      title: 'Create an Image',
      description: 'Generate high quality visuals based on your prompt, including photos, illustrations and UI concepts.',
    },
    {
      image: 'https://images.unsplash.com/photo-1455849318743-b2233052fcff?w=400&h=300&fit=crop',
      title: 'Write Content',
      description: 'Produce clear and engaging text for any purpose, from messages and emails to full articles or scripts.',
    },
    {
      image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=400&h=300&fit=crop',
      title: 'Generate Ideas',
      description: 'Explore structured suggestions and creative directions to help you start or expand any project.',
    },
    {
      image: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=400&h=300&fit=crop',
      title: 'Build with Code',
      description: 'Create, review or improve code snippets and logic to speed up your development process.',
    },
  ]

  return (
    <div className="flex-1 flex flex-col items-center justify-center px-8 py-12 relative bg-[#0f0f0f]">
      {/* Main Content */}
      <div className="max-w-[1100px] w-full">
        {/* Icon and Title */}
        <div className="flex flex-col items-center mb-12">
          <div className="w-[80px] h-[80px] bg-gradient-to-br from-blue-500 to-purple-600 rounded-[22px] flex items-center justify-center mb-6 shadow-lg">
            <Sparkles className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-[34px] font-bold text-white mb-2.5">Create anything with Magic</h1>
          <p className="text-[15px] text-gray-400">Where should we start?</p>
        </div>

        {/* Feature Cards */}
        <div className="grid grid-cols-4 gap-5 mb-16">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-[#1c1c1c] border border-[#2d2d2d] rounded-[14px] overflow-hidden hover:border-gray-600 transition-all cursor-pointer group"
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={feature.image}
                  alt={feature.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-4">
                <h3 className="font-semibold text-[15px] text-white mb-1.5">{feature.title}</h3>
                <p className="text-[13px] text-gray-400 leading-[1.5]">{feature.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Input Area */}
        <div className="max-w-[750px] mx-auto">
          <div className="bg-[#1c1c1c] border border-[#2d2d2d] rounded-[18px] p-4">
            <textarea
              placeholder="Write something"
              className="w-full bg-transparent text-white text-[15px] placeholder-gray-500 resize-none outline-none mb-3.5"
              rows={1}
            />
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-0.5">
                <button className="p-2.5 hover:bg-[#2d2d2d] rounded-xl transition-colors">
                  <Sparkles className="w-[18px] h-[18px] text-gray-400" />
                </button>
                <button className="p-2.5 hover:bg-[#2d2d2d] rounded-xl transition-colors">
                  <Paperclip className="w-[18px] h-[18px] text-gray-400" />
                </button>
                <button className="flex items-center gap-1 px-3 py-2 hover:bg-[#2d2d2d] rounded-xl transition-colors">
                  <span className="text-gray-400 text-[14px]">Auto</span>
                  <ChevronDown className="w-[14px] h-[14px] text-gray-400" />
                </button>
              </div>
              <div className="flex items-center gap-1">
                <button className="p-2.5 hover:bg-[#2d2d2d] rounded-xl transition-colors">
                  <AudioWaveform className="w-[18px] h-[18px] text-gray-400" />
                </button>
                <button className="p-2.5 bg-white hover:bg-gray-100 rounded-xl transition-colors">
                  <ArrowUp className="w-[18px] h-[18px] text-black" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Home