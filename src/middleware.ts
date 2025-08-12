// src/middleware.ts  (atau middleware.ts di root)
import { clerkMiddleware } from '@clerk/nextjs/server';

export default clerkMiddleware();

// Pastikan rute yang kamu akses masuk ke matcher ini:
export const config = {
  matcher: [
    // Semua route aplikasi non-static
    '/((?!.+\\.[\\w]+$|_next).*)',
    '/',                 // optional, untuk root
    '/(api|trpc)(.*)',   // API routes/Route Handlers
  ],
};
