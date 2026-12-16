import { CheckCircle2, MapPin, Settings } from "lucide-react";

export default function AchievementsSection() {
  return (
    <section id="achievements" className="overflow-hidden">
      <div className="flex min-h-0 flex-col gap-y-8 w-full">
        <div className="flex flex-col gap-y-4 items-center justify-center">
          <div className="flex items-center w-full">
            <div className="flex-1 h-px bg-linear-to-r from-transparent from-5% via-border via-95% to-transparent" />
            <div className="border bg-primary z-10 rounded-xl px-4 py-1">
              <span className="text-background text-sm font-medium">Achievements</span>
            </div>
            <div className="flex-1 h-px bg-linear-to-l from-transparent from-5% via-border via-95% to-transparent" />
          </div>
          <div className="flex flex-col gap-y-3 items-center justify-center">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl text-center">Launched Uventer – Event Booking App</h2>
            <p className="text-muted-foreground md:text-lg/relaxed lg:text-base/relaxed xl:text-lg/relaxed text-balance text-center">
              Launch of Uventer – event booking app designed for local business and corporate events! We are honored that P. A. Mohammed Riyas, Minister for Public Works Department (PWD) and Tourism, and Ashique sir (Ashique Associates) officially launched the app.
            </p>
          </div>
        </div>
        
        <div className="max-w-[560px] mx-auto w-full border border-border rounded-3xl overflow-hidden bg-card shadow-sm p-3">
          <div className="w-full aspect-[16/10] rounded-2xl overflow-hidden bg-muted">
            <img
              src="/achieve.png"
              alt="Uventer App Launch"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="px-3 pt-5 pb-2">
            <h3 className="text-2xl font-semibold tracking-tight">Uventer App Launch</h3>
            <p className="text-sm font-medium text-muted-foreground mt-1">
              April 29th, 2026 &middot; Head X Future 2.0
            </p>
            <p className="text-sm text-muted-foreground leading-relaxed mt-4">
              This project was brought to life with the vision and ideas of Rafeeq KMC sir and Unais Hg sir, whose guidance played a key role in shaping Uventer. Uventer is a smart event booking platform focused on local regions.
            </p>
          </div>

          <div className="px-3 pt-4 pb-2 flex items-center justify-between gap-4 flex-wrap">
            <div className="flex items-center gap-6">
              <div>
                <div className="text-base font-semibold">Discover</div>
                <div className="text-xs text-muted-foreground">Events</div>
              </div>
              <div>
                <div className="text-base font-semibold">Book</div>
                <div className="text-xs text-muted-foreground">Tickets</div>
              </div>
              <div>
                <div className="text-base font-semibold">Manage</div>
                <div className="text-xs text-muted-foreground">Corporate</div>
              </div>
            </div>
            <a
              href="#"
              className="rounded-full border border-border bg-muted/60 hover:bg-muted px-5 py-2.5 text-sm font-medium shadow-sm transition-colors"
            >
              Read Blog Article
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
