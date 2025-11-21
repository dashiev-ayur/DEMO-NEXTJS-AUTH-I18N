import Header from "@/app_widgets/Header";
import Main from "@/app_widgets/Main";
import Private from "@/app_widgets/Private";
import Stack from "@/shared/ui/Stack";
import AboutBlock from "@/app_widgets/AboutBlock";

export default function AboutPage() {
  return (
    <>
      <Header />
      <Main>
        <Private>
          <Stack>
            <AboutBlock />
          </Stack>
        </Private>
      </Main>
    </>
  );
}
