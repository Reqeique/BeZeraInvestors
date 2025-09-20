"use client";

import { useEffect } from "react";
import { initializeApp, getApps } from "firebase/app";
import { getAnalytics, isSupported } from "firebase/analytics";
import { firebaseConfig } from "@/lib/firebase";

export function FirebaseAnalytics() {
  useEffect(() => {
    if (typeof window !== "undefined") {
      if (getApps().length === 0) {
        initializeApp(firebaseConfig);
      }
      isSupported().then((supported) => {
        if (supported) {
          getAnalytics();
        }
      });
    }
  }, []);

  return null;
}
