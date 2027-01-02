import { type FC, useEffect } from "react";
import { getSurfaceColor } from "../../_/canvas-engines/utils";
import { PageLayout } from "../../_/components/PageLayout";
import { PageTitle } from "../../_/components/PageTitle";
import { useDataFetch } from "../../_/hooks/useDataFetch";
import { useGlobalCanvas } from "../../_/hooks/useGlobalCanvas";
import { useTheme } from "../../_/hooks/useTheme";
import type { TypeListBlogResponse } from "../api/blog";
import { BlogList } from "../components/BlogList";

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
