import { type FC, useEffect } from "react";
import { useLoaderData } from "react-router";
import { getSurfaceColor } from "../../_/canvas-engines/utils";
import { PageLayout } from "../../_/components/PageLayout";
import { PageTitle } from "../../_/components/PageTitle";
import { useGlobalCanvas } from "../../_/hooks/useGlobalCanvas";
import { useTheme } from "../../_/hooks/useTheme";
import { BlogList } from "../components/BlogList";
import type { blogListLoader } from "./blogListLoader";

export const BlogListPage: FC = () => {
  const theme = useTheme();
  const { engine } = useGlobalCanvas();

  const { blogs } = useLoaderData<typeof blogListLoader>();

  useEffect(() => {
    if (engine == null || theme == null) {
      return;
    }
    engine.render.drawBackgroundGrid(getSurfaceColor("backgroundGrid", theme));
  }, [engine, theme]);

  return (
    <PageLayout title="Blog｜EE-BBB.©">
      <PageTitle title="Blog" />
      <BlogList blogs={blogs} />
    </PageLayout>
  );
};
