"use client";

import { useState } from "react";
import { Button } from "@/components/atoms/Button";
import { Container } from "@/components/atoms/Container";
import { PostCard } from "@/components/molecules/PostCard";
import { PostRow } from "@/components/molecules/PostRow";
import { SectionHeader } from "@/components/molecules/SectionHeader";
import { SegmentFilter } from "@/components/molecules/SegmentFilter";
import { headings } from "@/content/home";
import { postCategories, posts } from "@/content/posts";
import { site } from "@/content/site";
import type { PostCategory } from "@/content/types";

type Filter = PostCategory | "Todos";

const options = (["Todos", ...postCategories] as Filter[]).map((id) => ({ id, label: id }));

export function BlogSection() {
  const [category, setCategory] = useState<Filter>("Todos");
  const [featured, ...rest] = posts.filter(
    (post) => category === "Todos" || post.category === category,
  );

  return (
    <section id="blog" aria-labelledby="blog-titulo" className="pb-24 sm:pb-32">
      <Container>
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeader id="blog-titulo" {...headings.blog} />
          <SegmentFilter
            label="Filtrar artigos por categoria"
            options={options}
            value={category}
            onChange={setCategory}
          />
        </div>
        <div className="mt-10 sm:mt-14" aria-live="polite">
          {featured && <PostCard {...featured} />}
          {rest.length > 0 && (
            <ul className="mt-12 grid gap-x-12 border-b border-line md:grid-cols-2">
              {rest.map((post) => (
                <li key={post.url}>
                  <PostRow {...post} />
                </li>
              ))}
            </ul>
          )}
        </div>
        <Button variant="outline" href={site.blogUrl} external className="mt-10 w-full sm:w-auto">
          Ver todos os artigos
        </Button>
      </Container>
    </section>
  );
}
