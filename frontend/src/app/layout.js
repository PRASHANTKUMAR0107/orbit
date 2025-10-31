"use client";
import "../app/globals.css";
import { Provider, useSelector } from "react-redux";
import { PersistGate } from "redux-persist/integration/react";
import { store, persistor } from "../redux/store";
import NavBar from "../components/NavBar";
import { useEffect, useRef } from "react";
import { initSocket } from "../sockets/socket";

function SocketHandler() {
  const { user } = useSelector((state) => state.auth);
  const initialized = useRef(false);

  useEffect(() => {
    if (!user?._id || initialized.current) return;
    initialized.current = true;
    initSocket(user._id);
  }, [user?._id]);

  return null;
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Provider store={store}>
          <PersistGate loading={<div>Loading session...</div>} persistor={persistor}>
            <SocketHandler />
            <NavBar />
            <main className="py-6 px-2 max-w-7xl mx-auto">{children}</main>
          </PersistGate>
        </Provider>
      </body>
    </html>
  );
}
