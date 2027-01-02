import { data, type RouteObject } from "react-router";
import { App } from "../features/app/App";
import { BlogListPage } from "../features/blog/pages/BlogListPage";
import { blogListLoader } from "../features/blog/pages/blogListLoader";
import { TopPage } from "../features/top/pages/TopPage";

export const routes: RouteObject[] = [
  {
    path: "/",
    Component: App,
    children: [
      { index: true, Component: TopPage },
      { path: "blog", loader: blogListLoader, Component: BlogListPage },
      { path: "*", loader: () => data(null, { status: 404 }), element: null },
    ],
  },
];
