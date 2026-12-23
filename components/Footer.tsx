export default function Footer(){
    return(
         <footer className="w-full border-t border-[#344052] bg-[#101c2d] px-6 py-4 text-xs text-[#c5d0df]">
                <div className="mx-auto flex max-w-5xl flex-col sm:flex-row items-center justify-between gap-3">
                  <span>WriteBuilder · Open Source by Kilyxe</span>
                  <div className="flex flex-wrap items-center gap-2 text-[#c5d0df]">
                    <a href="https://kilyxe.com" target="_blank" rel="noopener noreferrer" className="rounded-[4px] px-2 py-1 hover:text-white hover:underline underline-offset-[5px]">Kilyxe</a>
                    <a href="https://github.com/lm-vicente-j/WriteBuilder" target="_blank" rel="noopener noreferrer" className="rounded-[4px] px-2 py-1 hover:text-white hover:underline underline-offset-[5px]">GitHub</a>
                  </div>
                </div>
              </footer>
    );
}
