import { workTopics } from './topics-work.js'
import { createTopics } from './topics-create.js'

export const topics = [...workTopics,...createTopics]
export const tracks = [
  {key:'WORK', ko:'AI 업무 실무', en:'Gen AI at Work'},
  {key:'BUILD', ko:'개발 · 자동화 · 플랫폼', en:'Build · Automate · Platforms'},
  {key:'CREATE', ko:'콘텐츠 · 영상', en:'Content · Video'},
  {key:'TEACH', ko:'리터러시 · 교육 전문', en:'Literacy · Teaching'},
]
// Keep the five audience-specific pages and their URLs as extended workshop examples.
export const related = {
  'generative-ai':['public-sector-ai','small-business-ai'],
  'prompt-engineering':['public-sector-ai'],
  'data-visualization':['small-business-ai'],
  'no-code-automation':[],
  'vibe-coding':['career-educators','small-business-ai'],
  'ai-agents':[],
  'google-workspace':['university-teaching'],
  claude:[],
  'ai-content':[],
  'short-form-video':[],
  'ai-video-production':['university-teaching'],
  'ai-literacy':['digital-literacy'],
  'writing-learning':['university-teaching','digital-literacy'],
  'trainer-development':['career-educators','university-teaching'],
}
export const topicText = (topic,lang)=>topic[lang==='ko'?'kr':'eng']
