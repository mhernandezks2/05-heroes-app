import { CustomJumbotron } from "@/components/custom/CustomJumbotron";
import { HeroStats } from "@/heroes/components/HeroStats";
import { SearchControls } from "./ui/SearchControls";
import { CustomBreadcrumbs } from "@/components/custom/CustomBreadcrumbs";

export const SearchPage = () => {
    return (
        <>
            <CustomJumbotron title="Heroes App" description="Search your favorite heroes" />

            <CustomBreadcrumbs currentPage="Search"
                breadcrumbs={
                    [
                        { label: 'Home1', to: '/' },
                        { label: 'Home2', to: '/' },
                        { label: 'Home3', to: '/' },
                    ]
                } 
            />

            <HeroStats />

            {/* Search Controls */}
            <SearchControls />
        </>
    )
}

export default SearchPage;
