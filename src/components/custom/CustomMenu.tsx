import { NavigationMenuItem, NavigationMenuLink } from "@radix-ui/react-navigation-menu"
import { Link } from "react-router"

export const CustomMenu = () => {
    return (
        <NavigationMenuItem>
            <NavigationMenuLink asChild>
                <Link href="/docs">Docs</Link>
            </NavigationMenuLink>
        </NavigationMenuItem>
    )
}
