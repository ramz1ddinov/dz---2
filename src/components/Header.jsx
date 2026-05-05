import React from "react";

export default function App() {

  const Navbar = () => (
    <div className="absolute top-0 left-0 w-full flex justify-between items-center px-10 py-5 text-white z-10">
      <h1 className="text-2xl font-bold">Tennis</h1>
      <div className="flex gap-6 text-sm">
        <a href="#">Главная</a>
        <a href="#">О клубе</a>
        <a href="#">Услуги</a>
        <a href="#">Цены</a>
      </div>
    </div>
  );

  const Hero = () => (
    <div className="relative h-screen bg-[url('https://samaragis.ru/wp-content/uploads/2025/03/photo-1576972405668-2d020a01cbfa.jpeg')] bg-cover bg-center">
      <div className="absolute inset-0 bg-black/40"></div>
      <Navbar />

      <div className="relative z-10 text-white px-16 pt-40 max-w-xl">
        <h1 className="text-4xl font-bold">
          Петербургский теннисный клуб имени М.А. Пасечникова
        </h1>
        <button className="mt-6 bg-purple-500 px-6 py-3 rounded-full hover:bg-purple-600">
          ▶ Видео
        </button>
      </div>

      <div className="absolute bottom-0 w-full grid grid-cols-4">
        {["Аренда корта", "Детский теннис", "Сборы", "Расписание"].map((item, i) => (
          <div key={i} className="bg-purple-400 text-white p-6 text-center hover:bg-purple-500">
            {item}
          </div>
        ))}
      </div>
    </div>
  );

  const Cards = () => (
    <div className="py-20 px-16 grid grid-cols-3 gap-8">
      {[
        { title: "Грунт", img: "https://i.pinimg.com/originals/2e/6b/f4/2e6bf4d78db461b923413cc441252980.png" },
        { title: "Трава", img: "https://festivalnauki.ru/upload/iblock/9ca/gj1cphysmconc9yrlogwn19pnb8etyb9/matthias_david_0wbYOLZwDPY_unsplash.jpg" },
        { title: "Хард", img: "https://i.pinimg.com/236x/4d/98/d8/4d98d87017e9af71df7103c9212b3aae.jpg" }
      ].map((item, i) => (
        <div key={i} className="bg-white shadow hover:shadow-xl transition overflow-hidden">
          <img src={item.img} className="h-56 w-full object-cover hover:scale-110 transition duration-300" />
          <div className="p-4 font-semibold">{item.title}</div>
        </div>
      ))}
    </div>
  );

  const About = () => (
    <div className="px-16 py-20 flex gap-10">
      <img src="https://images.unsplash.com/photo-1517649763962-0c623066013b"
        className="w-1/2 rounded" />
      <div className="bg-[#eee3d6] p-10 w-1/2">
        <h2 className="text-2xl font-bold mb-4">Спортивный клуб</h2>
        <p className="text-gray-600">Imperdiet lorem ipsum, pulvinar aliquet sit ultricies in sit turpis. Ultricies erat pretium risus quam tincidunt non viverra porttitor. Sollicitudin enim nunc in nisi donec vel. Blandit mauris vitae amet aliquet ultrices mauris pellentesque. Non ipsum commodo, sit mi sit netus aenean nisl. ]Donec sit pellentesque enim, vestibulum.
          Condimentum hac adipiscing purus in augue nisi. Convallis ut nisi.</p>
        <h2 className="text-2xl font-bold mb-2">Ornare orci ut dictum nulla fames. </h2>
        <p className="text-gray-600">Euismod diam, vel venenatis bibendum sodales sem hendrerit vulputate sagittis.
          Nisl senectus sed malesuada donec. Interdum malesuada bibendum imperdiet elementum auctor vitae in.
          Quam purus ornare dictum pharetra. Sed viverra tellus sollicitudin urna, sagittis.
          Scelerisque urna senectus commodo, nam. Donec nibh tempus imperdiet nisi, tincidunt mus egestas nisl nullam.</p>
      </div>
    </div>
  );

  const Coaches = () => (
    <div className="px-16 py-20">
      <h2 className="text-2xl font-bold mb-10">Тренеры</h2>
      <div className="grid grid-cols-6 gap-6">
        {[
          "https://randomuser.me/api/portraits/men/11.jpg",
          "https://randomuser.me/api/portraits/men/12.jpg",
          "https://randomuser.me/api/portraits/men/13.jpg",
          "https://randomuser.me/api/portraits/men/14.jpg",
          "https://randomuser.me/api/portraits/men/15.jpg",
          "https://randomuser.me/api/portraits/men/16.jpg",
        ].map((img, i) => (
          <div key={i} className="text-center">
            <img src={img}
              className="w-full h-32 object-cover rounded" />
            <p>Trainer {i + 1}</p>
          </div>
        ))}
      </div>
    </div>
  );

  const Pricing = () => (
    <div className="px-16 py-20 grid grid-cols-2 gap-10">
      <div>
        <h2 className="text-2xl font-bold mb-6">Цены</h2>
        {["Сезон", "Абонементы", "Скидки"].map((i, index) => (
          <div key={index} className="bg-purple-400 text-white p-4 mb-4 hover:bg-purple-500 transition">
            {i}
          </div>
        ))}
      </div>

      <img src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5"
        className="w-full h-56 object-cover rounded" />
    </div>
  );

  const Footer = () => (
    <div className="bg-[#e8dccf] py-6 text-center">
      2022 © Все права защищены
    </div>
  );

  return (
    <div className="font-sans">
      <Hero />
      <Cards />
      <About />
      <Coaches />
      <Pricing />
      <Footer />
    </div>
  );
}
