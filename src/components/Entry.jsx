export default function Entry(props) {
    return (
        <main className="p-9 max-w-3xl mx-auto">
            <div className="flex gap-5 ">
                <img src={props.img.src} alt={props.img.alt} className="rounded object-cover w-52 h-80" />
                <div className="mt-4">
                    <div className="flex items-center mb-2">
                        <img src="/marker.png" className="w-5 h-5" alt="location marker" />
                        <span className="mr-5 uppercase">{props.country}</span>
                        <a href={props.googleMapsLink} className="text-sm underline">View on Google Map</a>
                    </div>
                    <p className="text-2xl font-semibold mb-4">{props.title}</p>
                    <p className="font-semibold mb-2">{props.dates}</p>
                    <p>{props.text}</p>
                </div>
            </div>
        </main>
    )
}