import Link from "next/link";

export default function Footer(){
    return(
         <footer className="w-full border-t border-zinc-800 bg-zinc-950 px-6 py-4 text-xs text-zinc-500">
                <div className="mx-auto flex max-w-5xl flex-col sm:flex-row items-center justify-between gap-3">
                  <span>WriteBuilder · Open Source Creative Suite</span>
                  <div className="flex flex-wrap items-center gap-4 text-zinc-400">
                    <a href="https://github.com/lm-vicente-j/WriteBuilder" target="_blank" rel="noopener noreferrer" className="hover:text-zinc-100">GitHub</a>
                  </div>
                </div>
              </footer>
    );
}