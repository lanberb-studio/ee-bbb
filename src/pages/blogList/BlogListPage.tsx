import { type FC, useEffect } from "react";
import { PageLayout } from "../../app/components/PageLayout";
import { PageTitle } from "../../app/components/PageTitle";
import { useDataFetch } from "../../app/hooks/useDataFetch";
import { useGlobalCanvas } from "../../app/hooks/useGlobalCanvas";
import { useTheme } from "../../app/hooks/useTheme";
import { getSurfaceColor } from "../../canvas/utils";
import type { TypeListBlogResponse } from "../../server/schema";
import { BlogList } from "./components/BlogList";

export const BlogListPage: FC = () => {
  const theme = useTheme();
  const { engine } = useGlobalCanvas();

  const { data } = useDataFetch<TypeListBlogResponse>("/api/blogs");
  console.log(data);

  useEffect(() => {
    if (engine == null || theme == null) {
      return;
    }
    engine.render.drawBackgroundGrid(getSurfaceColor("backgroundGrid", theme));
  }, [engine, theme]);

  return (
    <PageLayout title="Blog｜EE-BBB.©">
      <PageTitle title="Blog" />
      <BlogList blogs={data?.blogs ?? []} />
    </PageLayout>
  );
};
