import React from "react";

export default function OroDelValleLanding() {
  const products = [
    { id: 1, name: "Mermelada de Aguaymanto", price: "S/15", desc: "Mermelada artesanal con trozos de fruta, endulzada con panela.", img: "https://picsum.photos/seed/mermelada/600/400" },
    { id: 2, name: "Jugo Natural de Aguaymanto", price: "S/10", desc: "Jugo 100% natural, sin conservantes, con el sabor auténtico del valle.", img: "https://picsum.photos/seed/jugo/600/400" },
    { id: 3, name: "Galletas de Aguaymanto", price: "S/8", desc: "Crujientes galletas con trozos de aguaymanto deshidratado.", img: "https://picsum.photos/seed/galletas/600/400" }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-yellow-50 via-yellow-100 to-white text-gray-900">
      <header className="max-w-6xl mx-auto p-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-full bg-yellow-500 flex items-center justify-center shadow-md">🌄</div>
          <div>
            <h1 className="text-2xl font-extrabold">Oro del Valle</h1>
            <p className="text-sm text-gray-600">Deliciosos productos artesanales de aguaymanto</p>
          </div>
        </div>
      </header>
      {/* ...rest omitted for brevity */}
    </div>
  );
}