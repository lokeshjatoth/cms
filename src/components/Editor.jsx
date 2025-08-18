"use client";
import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { LexicalComposer } from "@lexical/react/LexicalComposer";
import { RichTextPlugin } from "@lexical/react/LexicalRichTextPlugin";
import { ContentEditable } from "@lexical/react/LexicalContentEditable";
import { HistoryPlugin } from "@lexical/react/LexicalHistoryPlugin";
import { OnChangePlugin } from "@lexical/react/LexicalOnChangePlugin";
import { AutoFocusPlugin } from "@lexical/react/LexicalAutoFocusPlugin";
import LexicalErrorBoundary from "@lexical/react/LexicalErrorBoundary";
import { HeadingNode, QuoteNode } from "@lexical/rich-text";
import { CodeNode } from "@lexical/code";

import { EditorState } from "lexical";
import { useLexicalComposerContext } from "@lexical/react/LexicalComposerContext";
import { FORMAT_TEXT_COMMAND } from "lexical";

// Icons
import { Bold, Italic } from "lucide-react";
import { slugify } from "slugmaster";
import ImageUpload from "./ImageUpload";

// ✅ Toolbar with only Bold & Italic
function Toolbar() {
  const [editor] = useLexicalComposerContext();

  const applyFormat = (format) => {
    editor.dispatchCommand(FORMAT_TEXT_COMMAND, format);
  };

  const buttonStyle =
    "flex items-center justify-center gap-1 px-2 sm:px-3 py-2 rounded-lg bg-zinc-700 text-white text-xs sm:text-sm hover:bg-zinc-600 active:scale-95 transition transform duration-150 shadow-sm";

  return (
    <div className="flex flex-wrap gap-2 border-b border-gray-300 mb-3 pb-2">
      <button
        type="button"
        onClick={() => applyFormat("bold")}
        className={buttonStyle}
      >
        <Bold size={16} />
        <span className="hidden sm:inline">Bold</span>
      </button>
      <button
        type="button"
        onClick={() => applyFormat("italic")}
        className={buttonStyle}
      >
        <Italic size={16} />
        <span className="hidden sm:inline">Italic</span>
      </button>
    </div>
  );
}

// ✅ LexicalEditor with Bold & Italic support
function LexicalEditor({ onChange }) {
  const initialConfig = {
    namespace: "MyEditor",
    theme: {
      paragraph: "mb-2",
    },
    onError(error) {
      console.error(error);
    },
    nodes: [HeadingNode, QuoteNode, CodeNode],
  };

  const handleChange = (editorState) => {
    editorState.read(() => {
      const json = editorState.toJSON();
      onChange(JSON.stringify(json));
    });
  };

  return (
    <LexicalComposer initialConfig={initialConfig}>
      <Toolbar />
      <RichTextPlugin
        contentEditable={
          <ContentEditable className="border border-gray-200 rounded p-2 min-h-[150px]" />
        }
        placeholder={<div className="text-gray-400">Write your content...</div>}
        ErrorBoundary={LexicalErrorBoundary}
      />
      <HistoryPlugin />
      <AutoFocusPlugin />
      <OnChangePlugin onChange={handleChange} />
    </LexicalComposer>
  );
}

// ✅ Main form
export default function Edtior({ onSave }) {
  const [content, setContent] = useState("");
  const { register, handleSubmit } = useForm();
  const [ogImage, setOgImage] = useState("");

  const handleForm = (data) => {
    console.log({ ...data, content }, "Hello world");
    const generatedSlug = slugify(data.title);
    onSave({ ...data, content, slug: generatedSlug, ogImage });
  };

  return (
    <section>
      <form className="space-y-4" onSubmit={handleSubmit(handleForm)}>
        <input
          {...register("title")}
          placeholder="Enter the post title"
          className="font-bold text-xl bg-zinc-600 px-3 py-2 rounded-sm outline-none w-full"
          type="text"
        />
        
        <LexicalEditor onChange={setContent} />
        <input
          {...register("excerpt")}
          placeholder="Enter the post excerpt"
          className="font-bold text-xl bg-zinc-600 px-3 py-2 rounded-sm outline-none w-full"
          type="text"
        />
        <input
          {...register("category")}
          placeholder="Enter the category"
          className="font-bold text-xl bg-zinc-600 px-3 py-2 rounded-sm outline-none w-full"
          type="text"
        />
        <h2 className="text-xl font-bold">SEO Data</h2>
        <ImageUpload returnImage = {setOgImage}/>
        <input
          {...register("keywords")}
          placeholder="Enter keywords"
          className="font-bold text-xl bg-zinc-600 px-3 py-2 rounded-sm outline-none w-full"
          type="text"
        />
        <input
          {...register("metaDescription")}
          placeholder="Enter Meta Description"
          className="font-bold text-xl bg-zinc-600 px-3 py-2 rounded-sm outline-none w-full"
          type="text"
        />
        <div className="flex gap-2">
          <select
            {...register("status")}
            className="font-bold text-xl bg-zinc-600 px-3 py-1 rounded-sm outline-none"
          >
            <option value="DRAFT">Draft</option>
            <option value="PUBLISHED">Publish</option>
          </select>
          <button
            className="bg-zinc-800 px-3 py-2 rounded cursor-pointer"
            type="submit"
          >
            Save
          </button>
        </div>
        
      </form>
    </section>
  );
}
