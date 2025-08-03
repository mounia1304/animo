// src/components/Layout.js
import React from "react";

function Layout({ children }) {
  return (
    <div className="min-h-screen flex flex-col bg-[#f7f7f7] text-[#000957]">
      {/* Header */}
      <header className="bg-[#344CB7] text-white p-4 shadow-md">
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <h1 className="text-3xl font-bold">Animo</h1>
          <span className="text-sm italic">
            Des histoires à quatre pattes 🐾
          </span>
        </div>
      </header>

      {/* Contenu */}
      <main className="flex-1 max-w-5xl mx-auto w-full p-6">{children}</main>

      {/* Footer */}
      <footer className="bg-[#577BC1] text-white text-center py-3">
        &copy; {new Date().getFullYear()} Animo – Tous droits réservés
      </footer>
    </div>
  );
}

export default Layout;
