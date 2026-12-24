import Link from "next/link";
import ThemeToggle from "./ThemeToggle";

export default function Navbar(){
    return(
        <nav className="border-b">
            <Link href="/">Home</Link>
            <br />
            <Link href="/about">About</Link>
            <br />
            <Link href="/projects">My Projects</Link>

            <ThemeToggle />
        </nav>
    )
}