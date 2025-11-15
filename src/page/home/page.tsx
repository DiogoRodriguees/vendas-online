export function HomePage() {
    return (
        <div className="w-screen h-screen flex flex-col">
            <header className="bg-white h-16 flex justify-center items-center">
                <nav className="text-black flex gap-10">
                    <a href="">Home</a>
                    <a href="">Contato</a>
                    <a href="">Compras</a>
                </nav>
            </header>
            <div className="h-[100%-64px] w-full"></div>
        </div>
    );
}
