export function HomePage() {
  return (
    <section className="space-y-6 rounded-xl border border-slate-200 bg-white p-8 shadow-sm">
      <header className="space-y-2">
        <h1 className="text-3xl font-bold text-slate-900">IA06 – User Registration API with React Frontend</h1>
        <p className="text-slate-600">
          A streamlined registration experience that combines a NestJS API and a React frontend to
          help you launch secure onboarding flows quickly.
        </p>
      </header>

      <article className="space-y-4 text-slate-700">
        <p>
          The product focuses on delivering an intuitive sign-up journey, offering real-time
          validation, responsive layouts, and an API designed for rapid integration into existing
          systems.
        </p>

        <div className="rounded-lg bg-slate-50 p-5">
          <h2 className="text-lg font-semibold text-slate-900">Key Highlights</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5">
            <li>Secure password storage with bcrypt-powered hashing.</li>
            <li>Form validation powered by React Hook Form and Zod for instant feedback.</li>
            <li>Scalable API architecture using NestJS, Mongoose, and MongoDB Atlas compatibility.</li>
            <li>Optimistic UI updates backed by React Query&apos;s mutation handling.</li>
          </ul>
        </div>

        <p>
          Explore the registration module to see how the frontend and backend communicate, or review
          the API documentation and codebase to extend the functionality for your own projects.
        </p>
      </article>
    </section>
  );
}
