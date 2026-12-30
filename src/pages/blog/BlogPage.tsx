import type { ComponentType, FC, PropsWithChildren } from "react";
import { Stack } from "../../app/components/Stack";
import { Text } from "../../app/components/Text";

interface Props {
  /** MDXから読み込んだ記事本文 */
  content: ComponentType<{ components: Record<string, ComponentType<PropsWithChildren>> }>;
}

export const BlogPage: FC<Props> = ({ content: Content }) => {
  return (
    <Stack mx="auto" maxWidth={960} mt={160}>
      <Content
        components={{
          h1: ({ children }) => (
            <Text as="h1" ff="Zen Old Mincho" fw={400} fz={32} lh="140%">
              {children}
            </Text>
          ),
          h2: ({ children }) => <Text as="h2">{children}</Text>,
          h3: ({ children }) => <Text as="h3">{children}</Text>,
          h4: ({ children }) => <Text as="h4">{children}</Text>,
          h5: ({ children }) => <Text as="h5">{children}</Text>,
          h6: ({ children }) => <Text as="h6">{children}</Text>,
          p: ({ children }) => <Text as="p">{children}</Text>,
        }}
      />
    </Stack>
  );
};
