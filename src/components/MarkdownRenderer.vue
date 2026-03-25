<template>
  <div ref="markdownContainer" class="markdown-renderer" v-html="renderedHtml"></div>
</template>

<script setup>
import { computed } from 'vue'
import MarkdownIt from 'markdown-it'
import hljs from 'highlight.js'
import 'highlight.js/styles/github.css'
//md渲染组件
const props = defineProps({
  content: {
    type: String,
    default: ''
  }
})

const md = new MarkdownIt({
  html: true,
  linkify: true,
  typographer: true,
  highlight: function (str, lang) {
    if (lang && hljs.getLanguage(lang)) {
      try {
        return hljs.highlight(str, { language: lang }).value
      } catch (__) {}
    }
    return hljs.highlightAuto(str).value
  }
})

const renderedHtml = computed(() => {
  if (!props.content) return ''
  return md.render(props.content)
})
</script>

<style scoped>
.markdown-renderer {
  line-height: 1.6;
  padding: 16px;
}

.markdown-renderer :deep(h1),
.markdown-renderer :deep(h2),
.markdown-renderer :deep(h3) {
  margin: 20px 0 10px 0;
  font-weight: 600;
}

.markdown-renderer :deep(pre) {
  background: #f6f8fa;
  border-radius: 6px;
  padding: 16px;
  overflow-x: auto;
  margin: 16px 0;
}

.markdown-renderer :deep(code) {
  font-family: 'Courier New', Courier, monospace;
  background: #f6f8fa;
  padding: 2px 6px;
  border-radius: 4px;
}

.markdown-renderer :deep(pre code) {
  background: transparent;
  padding: 0;
}

.markdown-renderer :deep(blockquote) {
  border-left: 4px solid #409eff;
  padding: 12px 20px;
  margin: 16px 0;
  background-color: #ecf5ff;
  color: #606266;
  border-radius: 4px;
}

.markdown-renderer :deep(ul),
.markdown-renderer :deep(ol) {
  margin: 12px 0;
  padding-left: 24px;
}

.markdown-renderer :deep(li) {
  margin-bottom: 6px;
  line-height: 1.7;
}

.markdown-renderer :deep(table) {
  border-collapse: collapse;
  width: 100%;
  margin: 16px 0;
}

.markdown-renderer :deep(table th),
.markdown-renderer :deep(table td) {
  border: 1px solid #d9ecff;
  padding: 8px 12px;
}

.markdown-renderer :deep(table th) {
  background-color: #ecf5ff;
  font-weight: 600;
}

.markdown-renderer :deep(p) {
  margin: 8px 0;
  line-height: 1.8;
}

.markdown-renderer :deep(strong) {
  font-weight: 600;
  color: #303133;
}

.markdown-renderer :deep(em) {
  font-style: italic;
  color: #606266;
}
</style>
