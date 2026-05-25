const NewsCard = ({image, title}) => {
return (
<div
className="bg-white dark:bg-[#111111] rounded-[30px] overflow-hidden shadowsm hover:-translate-y-1 transition-all duration-300">
<img
src={image}
className="w-full h-60 object-cover"
/>
<div className="p-5">
<p className="text-sm text-gray-500 mb-3">
Science • 4 min read
</p>
<h1 className="text-2xl font-bold leading-snug dark:text-white">
{title}
</h1>
</div>
</div>
)
}
export default NewsCard