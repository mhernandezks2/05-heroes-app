import { CustomJumbotron } from "@/components/custom/CustomJumbotron";
import { HeroStats } from "@/heroes/components/HeroStats";
import { SearchControls } from "./ui/SearchControls";

export const SearchPage = () => {
    return (
        <>
            <CustomJumbotron title="Heroes App" description="Search your favorite heroes" />

            <HeroStats />

            {/* Search Controls */}
            <SearchControls />
        </>
    )
}

export default SearchPage;
