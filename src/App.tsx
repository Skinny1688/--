/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import {
  Bot,
  Cpu,
  Database,
  MessageSquare,
  Play,
  Send,
  Mail,
  Github,
  ExternalLink,
  ChevronRight,
  Zap,
  Layers,
  Code2,
  X,
  Rocket,
  Lightbulb,
  Settings,
  Brain
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
const workflowImg = new URL('../workflow.png', import.meta.url).href;

export default function App() {
  const [showVideoModal, setShowVideoModal] = useState(false);
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [selectedProject, setSelectedProject] = useState<'ecommerce' | 'vidpilot' | 'cosmetology' | null>(null);

  const openVideoModal = (project: 'ecommerce' | 'vidpilot' | 'cosmetology') => {
    setSelectedProject(project);
    setShowVideoModal(true);
  };

  const openDetailsModal = (project: 'ecommerce' | 'vidpilot' | 'cosmetology') => {
    setSelectedProject(project);
    setShowDetailsModal(true);
  };

  return (
    <div className="min-h-screen font-sans selection:bg-blue-500/30">
      
      {/* --- HEADER & NAVIGATION --- */}
      <header className="fixed top-0 w-full z-50 bg-gray-900/80 backdrop-blur-md border-b border-gray-800">
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
              <Zap className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold tracking-tight text-white">AI.Automator</span>
          </div>
          
          <div className="hidden md:flex items-center gap-8">
            <a href="#projects" className="text-sm font-medium hover:text-blue-400 transition-colors">Проекты</a>
            <a href="#services" className="text-sm font-medium hover:text-blue-400 transition-colors">Услуги</a>
            <a href="#skills" className="text-sm font-medium hover:text-blue-400 transition-colors">Навыки</a>
            <a href="#contact" className="text-sm font-medium hover:text-blue-400 transition-colors">Контакты</a>
          </div>

          <a 
            href="#contact" 
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 rounded-full transition-all active:scale-95"
          >
            Обсудить проект
          </a>
        </nav>
      </header>

      <main className="pt-16">
        
        {/* --- HERO SECTION --- */}
        <section className="relative py-20 lg:py-32 overflow-hidden">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-96 bg-blue-600/10 blur-[120px] rounded-full -z-10" />
          
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span className="inline-block px-3 py-1 text-xs font-semibold tracking-wider text-blue-400 uppercase bg-blue-400/10 rounded-full mb-6">
                AI Automation Specialist
              </span>
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold text-white tracking-tight mb-8">
                Разработка AI-агентов и систем <br className="hidden md:block" />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">
                  автоматизации бизнес-процессов
                </span>
              </h1>
              <p className="max-w-2xl mx-auto text-lg md:text-xl text-gray-400 mb-10 leading-relaxed">
                Интеграция LLM, создание сложных Telegram-ботов и автоматизация через n8n. 
                Помогаю бизнесу расти за счет внедрения искусственного интеллекта.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <a 
                  href="#contact" 
                  className="w-full sm:w-auto px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl transition-all shadow-lg shadow-blue-600/20 flex items-center justify-center gap-2 group"
                >
                  Обсудить проект
                  <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </a>
                <a 
                  href="#projects" 
                  className="w-full sm:w-auto px-8 py-4 bg-gray-800 hover:bg-gray-700 text-white font-bold rounded-xl transition-all border border-gray-700 flex items-center justify-center gap-2"
                >
                  Смотреть проекты
                </a>
              </div>
            </motion.div>
          </div>
        </section>

        {/* --- PORTFOLIO SECTION --- */}
        <section id="projects" className="py-20 bg-gray-900/50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-end justify-between mb-12">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Реализованные проекты</h2>
                <div className="h-1.5 w-20 bg-blue-600 rounded-full" />
              </div>
            </div>

            {/* Grid for projects - easy to add new ones */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              
              {/* PROJECT CARD 1 */}
              <motion.div 
                whileHover={{ y: -8 }}
                className="group bg-gray-800/50 border border-gray-700 rounded-2xl overflow-hidden flex flex-col h-full transition-all hover:border-blue-500/50 hover:shadow-2xl hover:shadow-blue-500/10"
              >
                {/* Video Placeholder */}
                <div 
                  className="relative aspect-video bg-gray-900 flex items-center justify-center group-hover:bg-gray-900/80 transition-colors cursor-pointer overflow-hidden"
                  onClick={() => openVideoModal('ecommerce')}
                >
                  <img 
                    src="https://img.youtube.com/vi/yI1LaOzlqqc/maxresdefault.jpg" 
                    alt="YouTube Preview" 
                    className="w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-gray-900/80 to-transparent opacity-40 group-hover:opacity-100 transition-opacity" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-16 h-16 bg-blue-600/20 rounded-full flex items-center justify-center border border-blue-500/30 group-hover:scale-110 transition-transform backdrop-blur-sm">
                      <Play className="w-8 h-8 text-blue-500 fill-blue-500" />
                    </div>
                  </div>
                  <div className="absolute bottom-4 left-4 text-[10px] font-mono text-white/70 bg-black/40 px-2 py-1 rounded backdrop-blur-md">СМОТРЕТЬ ДЕМО</div>
                </div>

                <div className="p-6 flex flex-col flex-grow">
                  <div className="flex flex-wrap gap-2 mb-4">
                    {['n8n', 'Supabase', 'LLM', 'Telegram API'].map((tag) => (
                      <span key={tag} className="px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider bg-gray-700 text-gray-300 rounded-md border border-gray-600">
                        {tag}
                      </span>
                    ))}
                  </div>
                  
                  <h3 className="text-xl font-bold text-white mb-3 group-hover:text-blue-400 transition-colors">
                    Умный e-commerce Telegram-бот
                  </h3>
                  
                  <p className="text-gray-400 text-sm leading-relaxed mb-6 flex-grow">
                    Полная автоматизация продаж магазина электроники. Бот консультирует покупателей (RAG-система на базе базы знаний) и принимает заказы, заменяя менеджера.
                  </p>

                  <div className="space-y-3 mb-6">
                    <div className="flex items-start gap-2 text-xs text-gray-300">
                      <div className="mt-1 w-1.5 h-1.5 bg-blue-500 rounded-full shrink-0" />
                      <span>Использование FSM (управление состояниями) для предотвращения конфликтов между ИИ-агентами.</span>
                    </div>
                  </div>

                  <div className="pt-6 border-t border-gray-700 mt-auto flex items-center justify-between">
                    <button 
                      onClick={() => openDetailsModal('ecommerce')}
                      className="text-sm font-bold text-blue-400 hover:text-blue-300 flex items-center gap-1 transition-colors"
                    >
                      Подробнее <ChevronRight className="w-4 h-4" />
                    </button>
                    <div className="flex gap-3">
                      <Github className="w-5 h-5 text-gray-500 hover:text-white cursor-pointer transition-colors" />
                      <ExternalLink className="w-5 h-5 text-gray-500 hover:text-white cursor-pointer transition-colors" />
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* PROJECT CARD 2: VidPilot */}
              <motion.div 
                whileHover={{ y: -8 }}
                className="group bg-gray-800/50 border border-gray-700 rounded-2xl overflow-hidden flex flex-col h-full transition-all hover:border-purple-500/50 hover:shadow-2xl hover:shadow-purple-500/10"
              >
                {/* Workflow Images Placeholder */}
                <div 
                  className="relative aspect-video bg-gray-900 flex items-center justify-center group-hover:bg-gray-900/80 transition-colors cursor-pointer overflow-hidden"
                  onClick={() => openDetailsModal('vidpilot')}
                >
                  <img
                    src={workflowImg}
                    alt="VidPilot Workflow"
                    className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-gray-900/80 to-transparent opacity-40 group-hover:opacity-100 transition-opacity" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-16 h-16 bg-purple-600/20 rounded-full flex items-center justify-center border border-purple-500/30 group-hover:scale-110 transition-transform backdrop-blur-sm">
                      <Layers className="w-8 h-8 text-purple-500" />
                    </div>
                  </div>
                  <div className="absolute bottom-4 left-4 text-[10px] font-mono text-white/70 bg-black/40 px-2 py-1 rounded backdrop-blur-md">СХЕМА ВОРКФЛОУ</div>
                </div>

                <div className="p-6 flex flex-col flex-grow">
                  <div className="flex flex-wrap gap-2 mb-4">
                    {['n8n', 'ElevenLabs', 'FFmpeg', 'Google Sheets'].map((tag) => (
                      <span key={tag} className="px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider bg-gray-700 text-gray-300 rounded-md border border-gray-600">
                        {tag}
                      </span>
                    ))}
                  </div>
                  
                  <h3 className="text-xl font-bold text-white mb-3 group-hover:text-purple-400 transition-colors">
                    VidPilot — Генерация видео из таблиц
                  </h3>
                  
                  <p className="text-gray-400 text-sm leading-relaxed mb-6 flex-grow">
                    Автоматическая система создания профессиональных видео на основе данных из Google Таблиц. Полный цикл от сценария до рендеринга без участия человека.
                  </p>

                  <div className="space-y-3 mb-6">
                    <div className="flex items-start gap-2 text-xs text-gray-300">
                      <div className="mt-1 w-1.5 h-1.5 bg-purple-500 rounded-full shrink-0" />
                      <span>Сокращение времени производства контента на 95% и масштабируемость до сотен роликов в день.</span>
                    </div>
                  </div>

                  <div className="pt-6 border-t border-gray-700 mt-auto flex items-center justify-between">
                    <button 
                      onClick={() => openDetailsModal('vidpilot')}
                      className="text-sm font-bold text-purple-400 hover:text-purple-300 flex items-center gap-1 transition-colors"
                    >
                      Подробнее <ChevronRight className="w-4 h-4" />
                    </button>
                    <div className="flex gap-3">
                      <Github className="w-5 h-5 text-gray-500 hover:text-white cursor-pointer transition-colors" />
                      <ExternalLink className="w-5 h-5 text-gray-500 hover:text-white cursor-pointer transition-colors" />
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* PROJECT CARD 3: Cosmetology Bot */}
              <motion.div
                whileHover={{ y: -8 }}
                className="group bg-gray-800/50 border border-gray-700 rounded-2xl overflow-hidden flex flex-col h-full transition-all hover:border-rose-500/50 hover:shadow-2xl hover:shadow-rose-500/10"
              >
                {/* Video Placeholder */}
                <div
                  className="relative aspect-video bg-gray-900 flex items-center justify-center group-hover:bg-gray-900/80 transition-colors cursor-pointer overflow-hidden"
                  onClick={() => openVideoModal('cosmetology')}
                >
                  <img
                    src="https://img.youtube.com/vi/jqdgUp4CPH4/maxresdefault.jpg"
                    alt="YouTube Preview"
                    className="w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-gray-900/80 to-transparent opacity-40 group-hover:opacity-100 transition-opacity" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-16 h-16 bg-rose-600/20 rounded-full flex items-center justify-center border border-rose-500/30 group-hover:scale-110 transition-transform backdrop-blur-sm">
                      <Play className="w-8 h-8 text-rose-500 fill-rose-500" />
                    </div>
                  </div>
                  <div className="absolute bottom-4 left-4 text-[10px] font-mono text-white/70 bg-black/40 px-2 py-1 rounded backdrop-blur-md">СМОТРЕТЬ ДЕМО</div>
                </div>

                <div className="p-6 flex flex-col flex-grow">
                  <div className="flex flex-wrap gap-2 mb-4">
                    {['RAG', 'LLM', 'Telegram API', 'n8n'].map((tag) => (
                      <span key={tag} className="px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider bg-gray-700 text-gray-300 rounded-md border border-gray-600">
                        {tag}
                      </span>
                    ))}
                  </div>
                  
                  <h3 className="text-xl font-bold text-white mb-3 group-hover:text-rose-400 transition-colors">
                    Умный бот для косметологии
                  </h3>
                  
                  <p className="text-gray-400 text-sm leading-relaxed mb-6 flex-grow">
                    Интеллектуальная система для автоматизации записей и консультаций в салонах красоты. Использует RAG для ответов о услугах и подборе процедур.
                  </p>

                  <div className="space-y-3 mb-6">
                    <div className="flex items-start gap-2 text-xs text-gray-300">
                      <div className="mt-1 w-1.5 h-1.5 bg-rose-500 rounded-full shrink-0" />
                      <span>Сокращение времени ответа с 15-30 минут до 5 секунд.</span>
                    </div>
                  </div>

                  <div className="pt-6 border-t border-gray-700 mt-auto flex items-center justify-between">
                    <button
                      onClick={() => openDetailsModal('cosmetology')}
                      className="text-sm font-bold text-rose-400 hover:text-rose-300 flex items-center gap-1 transition-colors"
                    >
                      Подробнее <ChevronRight className="w-4 h-4" />
                    </button>
                    <div className="flex gap-3">
                      <Github className="w-5 h-5 text-gray-500 hover:text-white cursor-pointer transition-colors" />
                      <ExternalLink className="w-5 h-5 text-gray-500 hover:text-white cursor-pointer transition-colors" />
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* PLACEHOLDER FOR FUTURE PROJECTS */}
              <div className="hidden lg:flex border-2 border-dashed border-gray-800 rounded-2xl items-center justify-center p-12 text-center group hover:border-gray-700 transition-colors">
                <div>
                  <div className="w-12 h-12 bg-gray-800 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-gray-700 transition-colors">
                    <Zap className="w-6 h-6 text-gray-600" />
                  </div>
                  <p className="text-gray-600 font-medium">Место для вашего <br />следующего проекта</p>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* --- SERVICES SECTION --- */}
        <section id="services" className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Мои услуги</h2>
              <div className="h-1.5 w-20 bg-blue-600 rounded-full mx-auto mb-6" />
              <p className="text-gray-400 max-w-xl mx-auto">Комплексные решения для вашего бизнеса с использованием передовых технологий автоматизации и ИИ.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              {/* Service 1 */}
              <motion.div 
                whileHover={{ scale: 1.02 }}
                className="p-8 bg-gray-800/30 border border-gray-700 rounded-3xl hover:bg-gray-800/50 hover:border-blue-500/50 transition-all group"
              >
                <div className="flex items-start gap-6">
                  <div className="w-14 h-14 bg-blue-600/10 rounded-2xl flex items-center justify-center shrink-0 group-hover:bg-blue-600/20 transition-colors">
                    <Settings className="w-7 h-7 text-blue-500" />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-white mb-3">Разработка систем автоматизации</h4>
                    <p className="text-gray-400 leading-relaxed">
                      Проектирование и внедрение сложных рабочих процессов через n8n и другие инструменты для исключения рутины и человеческого фактора.
                    </p>
                  </div>
                </div>
              </motion.div>

              {/* Service 2 */}
              <motion.div 
                whileHover={{ scale: 1.02 }}
                className="p-8 bg-gray-800/30 border border-gray-700 rounded-3xl hover:bg-gray-800/50 hover:border-purple-500/50 transition-all group"
              >
                <div className="flex items-start gap-6">
                  <div className="w-14 h-14 bg-purple-600/10 rounded-2xl flex items-center justify-center shrink-0 group-hover:bg-purple-600/20 transition-colors">
                    <Bot className="w-7 h-7 text-purple-500" />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-white mb-3">ИИ-боты и ассистенты</h4>
                    <p className="text-gray-400 leading-relaxed">
                      Создание умных Telegram и веб-ботов на базе GPT-4, Claude и локальных моделей для бизнеса и личного пользования.
                    </p>
                  </div>
                </div>
              </motion.div>

              {/* Service 3 */}
              <motion.div 
                whileHover={{ scale: 1.02 }}
                className="p-8 bg-gray-800/30 border border-gray-700 rounded-3xl hover:bg-gray-800/50 hover:border-emerald-500/50 transition-all group"
              >
                <div className="flex items-start gap-6">
                  <div className="w-14 h-14 bg-emerald-600/10 rounded-2xl flex items-center justify-center shrink-0 group-hover:bg-emerald-600/20 transition-colors">
                    <Rocket className="w-7 h-7 text-emerald-500" />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-white mb-3">Разработка MVP под ваши задумки</h4>
                    <p className="text-gray-400 leading-relaxed">
                      Быстрый запуск прототипа вашего продукта с использованием современных No-code и Low-code инструментов для проверки гипотез.
                    </p>
                  </div>
                </div>
              </motion.div>

              {/* Service 4 */}
              <motion.div 
                whileHover={{ scale: 1.02 }}
                className="p-8 bg-gray-800/30 border border-gray-700 rounded-3xl hover:bg-gray-800/50 hover:border-orange-500/50 transition-all group"
              >
                <div className="flex items-start gap-6">
                  <div className="w-14 h-14 bg-orange-600/10 rounded-2xl flex items-center justify-center shrink-0 group-hover:bg-orange-600/20 transition-colors">
                    <Brain className="w-7 h-7 text-orange-500" />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-white mb-3">Внедрение ИИ в любые процессы</h4>
                    <p className="text-gray-400 leading-relaxed">
                      Анализ вашего бизнеса и поиск точек роста через интеграцию нейросетей в существующую инфраструктуру и CRM.
                    </p>
                  </div>
                </div>
              </motion.div>

            </div>
          </div>
        </section>

        {/* --- SKILLS & EXPERTISE SECTION --- */}
        <section id="skills" className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Навыки и Экспертиза</h2>
              <p className="text-gray-400 max-w-xl mx-auto">Технологический стек и методологии, которые я использую для создания надежных AI-решений.</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              
              {/* Skill 1 */}
              <div className="p-8 bg-gray-800/30 border border-gray-700 rounded-2xl hover:bg-gray-800/50 transition-all group">
                <div className="w-12 h-12 bg-blue-600/10 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <Layers className="w-6 h-6 text-blue-500" />
                </div>
                <h4 className="text-lg font-bold text-white mb-3">Проектирование FSM</h4>
                <p className="text-sm text-gray-400 leading-relaxed">
                  Архитектура ботов на основе конечных автоматов для стабильной работы сложных сценариев.
                </p>
              </div>

              {/* Skill 2 */}
              <div className="p-8 bg-gray-800/30 border border-gray-700 rounded-2xl hover:bg-gray-800/50 transition-all group">
                <div className="w-12 h-12 bg-purple-600/10 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <Database className="w-6 h-6 text-purple-500" />
                </div>
                <h4 className="text-lg font-bold text-white mb-3">Внедрение RAG</h4>
                <p className="text-sm text-gray-400 leading-relaxed">
                  Создание систем поиска по базе знаний для точных и контекстных ответов ИИ.
                </p>
              </div>

              {/* Skill 3 */}
              <div className="p-8 bg-gray-800/30 border border-gray-700 rounded-2xl hover:bg-gray-800/50 transition-all group">
                <div className="w-12 h-12 bg-emerald-600/10 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <Code2 className="w-6 h-6 text-emerald-500" />
                </div>
                <h4 className="text-lg font-bold text-white mb-3">API & CRUD</h4>
                <p className="text-sm text-gray-400 leading-relaxed">
                  Глубокая интеграция с внешними сервисами, базами данных и сложная обработка данных.
                </p>
              </div>

              {/* Skill 4 */}
              <div className="p-8 bg-gray-800/30 border border-gray-700 rounded-2xl hover:bg-gray-800/50 transition-all group">
                <div className="w-12 h-12 bg-orange-600/10 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <Bot className="w-6 h-6 text-orange-500" />
                </div>
                <h4 className="text-lg font-bold text-white mb-3">Prompt Engineering</h4>
                <p className="text-sm text-gray-400 leading-relaxed">
                  Оптимизация промптов и маршрутизация запросов между различными LLM моделями.
                </p>
              </div>

            </div>
          </div>
        </section>

        {/* --- FOOTER & CONTACTS --- */}
        <section id="contact" className="py-20 bg-blue-600">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl md:text-5xl font-extrabold text-white mb-6">
              Готовы внедрить AI в ваш бизнес?
            </h2>
            <p className="text-blue-100 text-lg mb-12 max-w-2xl mx-auto">
              Давайте обсудим вашу задачу и найдем оптимальное решение для автоматизации ваших процессов.
            </p>
            
            <div className="flex flex-col md:flex-row items-center justify-center gap-6 mb-16">
              <a 
                href="mailto:semennikita52@gmail.com" 
                className="flex items-center gap-3 px-8 py-4 bg-white text-blue-600 font-bold rounded-2xl hover:bg-blue-50 transition-all"
              >
                <Mail className="w-6 h-6" />
                semennikita52@gmail.com
              </a>
              <a
                href="https://t.me/nikita_ai_pro"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 px-8 py-4 bg-blue-500 text-white font-bold rounded-2xl hover:bg-blue-400 transition-all border border-blue-400/30"
              >
                <Send className="w-6 h-6" />
                Написать в Telegram
              </a>
            </div>

            <div className="pt-12 border-t border-blue-500/50 flex flex-col md:flex-row items-center justify-between gap-6 text-blue-200 text-sm">
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 bg-white/20 rounded flex items-center justify-center">
                  <Zap className="w-4 h-4 text-white" />
                </div>
                <span className="font-bold text-white">AI.Automator</span>
              </div>
              <p>© {new Date().getFullYear()} Все права защищены. Разработано с помощью AI.</p>
              <div className="flex gap-6">
                <a href="https://www.linkedin.com/feed/" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">LinkedIn</a>
                <a href="https://github.com/Skinny1688" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">GitHub</a>
                <a href="https://www.instagram.com/invites/contact/?utm_source=ig_contact_invite&utm_medium=copy_link&utm_content=f4i0a6n" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">Instagram</a>
              </div>
            </div>
          </div>
        </section>

      </main>

      {/* --- VIDEO MODAL --- */}
      <AnimatePresence>
        {showVideoModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-gray-950/90 backdrop-blur-sm"
            onClick={() => setShowVideoModal(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative w-full max-w-5xl aspect-video bg-gray-900 rounded-2xl overflow-hidden shadow-2xl border border-gray-800"
              onClick={(e) => e.stopPropagation()}
            >
              <button 
                className="absolute top-4 right-4 z-10 p-2 bg-gray-900/50 hover:bg-gray-800 text-white rounded-full transition-colors"
                onClick={() => setShowVideoModal(false)}
              >
                <X className="w-6 h-6" />
              </button>
              
              <iframe
                src={
                  selectedProject === 'ecommerce' ? "https://www.youtube.com/embed/yI1LaOzlqqc?autoplay=1" :
                  selectedProject === 'cosmetology' ? "https://www.youtube.com/embed/jqdgUp4CPH4?autoplay=1" :
                  ""
                }
                title={
                  selectedProject === 'ecommerce' ? "Умный e-commerce Telegram-бот" :
                  selectedProject === 'cosmetology' ? "Умный бот для косметологии" :
                  "Демо проекта"
                }
                className="w-full h-full"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              ></iframe>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* --- DETAILS MODAL --- */}
      <AnimatePresence>
        {showDetailsModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-gray-950/90 backdrop-blur-sm overflow-y-auto"
            onClick={() => setShowDetailsModal(false)}
          >
            <motion.div
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 50, opacity: 0 }}
              className="relative w-full max-w-3xl bg-gray-900 rounded-3xl overflow-hidden shadow-2xl border border-gray-800 my-8"
              onClick={(e) => e.stopPropagation()}
            >
              <button 
                className="absolute top-6 right-6 z-10 p-2 bg-gray-800 hover:bg-gray-700 text-white rounded-full transition-colors"
                onClick={() => setShowDetailsModal(false)}
              >
                <X className="w-5 h-5" />
              </button>

              <div className="p-8 md:p-12">
                {selectedProject === 'ecommerce' ? (
                  <>
                    <div className="flex items-center gap-4 mb-8">
                      <div className="w-12 h-12 bg-blue-600 rounded-2xl flex items-center justify-center">
                        <Bot className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <h3 className="text-2xl md:text-3xl font-bold text-white">Умный e-commerce бот</h3>
                        <p className="text-blue-400 font-medium">Кейс: Автоматизация продаж электроники</p>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
                      <div className="space-y-6">
                        <div>
                          <h4 className="text-sm font-bold uppercase tracking-widest text-gray-500 mb-3">О проекте</h4>
                          <p className="text-gray-300 leading-relaxed">
                            Интеллектуальная система на базе LLM, которая полностью берет на себя первичную коммуникацию с клиентом. 
                            Использует RAG для ответов на сложные технические вопросы по товарам из базы данных.
                          </p>
                        </div>
                        <div>
                          <h4 className="text-sm font-bold uppercase tracking-widest text-gray-500 mb-3">Какие проблемы решает</h4>
                          <ul className="space-y-2 text-gray-300">
                            <li className="flex items-start gap-2">
                              <div className="mt-1.5 w-1.5 h-1.5 bg-blue-500 rounded-full shrink-0" />
                              <span>Высокая стоимость содержания штата менеджеров 24/7</span>
                            </li>
                            <li className="flex items-start gap-2">
                              <div className="mt-1.5 w-1.5 h-1.5 bg-blue-500 rounded-full shrink-0" />
                              <span>Потеря лидов из-за долгого ответа (более 15 минут)</span>
                            </li>
                            <li className="flex items-start gap-2">
                              <div className="mt-1.5 w-1.5 h-1.5 bg-blue-500 rounded-full shrink-0" />
                              <span>Ошибки при оформлении заказов и консультациях</span>
                            </li>
                          </ul>
                        </div>
                      </div>

                      <div className="space-y-6">
                        <div className="p-6 bg-blue-600/10 border border-blue-500/20 rounded-2xl">
                          <h4 className="text-sm font-bold uppercase tracking-widest text-blue-400 mb-4">Бизнес-метрики</h4>
                          <div className="space-y-4">
                            <div>
                              <div className="text-2xl font-bold text-white">5 сек.</div>
                              <div className="text-xs text-gray-400">Скорость ответа (было 30 мин.)</div>
                            </div>
                            <div>
                              <div className="text-2xl font-bold text-white">+25%</div>
                              <div className="text-xs text-gray-400">Конверсия в оформление заказа</div>
                            </div>
                            <div>
                              <div className="text-2xl font-bold text-white">80%</div>
                              <div className="text-xs text-gray-400">Автоматизация рутинных запросов</div>
                            </div>
                          </div>
                        </div>
                        <div>
                          <h4 className="text-sm font-bold uppercase tracking-widest text-gray-500 mb-3">Кому поможет</h4>
                          <p className="text-gray-300 text-sm leading-relaxed">
                            Владельцам интернет-магазинов, онлайн-школам и сервисам с большим потоком однотипных обращений в мессенджерах.
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-4">
                      <button 
                        onClick={() => { setShowDetailsModal(false); setShowVideoModal(true); }}
                        className="flex-1 px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl transition-all flex items-center justify-center gap-2"
                      >
                        <Play className="w-5 h-5 fill-white" />
                        Смотреть демо
                      </button>
                      <a 
                        href="#contact"
                        onClick={() => setShowDetailsModal(false)}
                        className="flex-1 px-8 py-4 bg-gray-800 hover:bg-gray-700 text-white font-bold rounded-xl transition-all border border-gray-700 flex items-center justify-center gap-2"
                      >
                        Заказать подобное
                      </a>
                    </div>
                  </>
                ) : selectedProject === 'vidpilot' ? (
                  <>
                    <div className="flex items-center gap-4 mb-8">
                      <div className="w-12 h-12 bg-purple-600 rounded-2xl flex items-center justify-center">
                        <Rocket className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <h3 className="text-2xl md:text-3xl font-bold text-white">VidPilot</h3>
                        <p className="text-purple-400 font-medium">Кейс: Автоматическая генерация видео</p>
                      </div>
                    </div>

                    <div className="mb-10 rounded-2xl overflow-hidden border border-gray-800 bg-gray-950">
                      <div className="px-4 py-2 bg-gray-800/50 border-b border-gray-800 flex items-center justify-between">
                        <span className="text-[10px] font-mono text-gray-400 uppercase tracking-widest">n8n Workflow Scheme</span>
                        <div className="flex gap-1.5">
                          <div className="w-2 h-2 rounded-full bg-red-500/50" />
                          <div className="w-2 h-2 rounded-full bg-yellow-500/50" />
                          <div className="w-2 h-2 rounded-full bg-green-500/50" />
                        </div>
                      </div>
                      <img
                        src={workflowImg}
                        alt="VidPilot n8n Workflow"
                        className="w-full h-auto opacity-80 hover:opacity-100 transition-opacity duration-500"
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
                      <div className="space-y-6">
                        <div>
                          <h4 className="text-sm font-bold uppercase tracking-widest text-gray-500 mb-3">О проекте</h4>
                          <p className="text-gray-300 leading-relaxed">
                            Система превращает Google Таблицу в готовое профессиональное видео. n8n workflow собирает сценарий, генерирует озвучку через ElevenLabs, подтягивает медиа и рендерит финальный ролик через FFmpeg.
                          </p>
                        </div>
                        <div>
                          <h4 className="text-sm font-bold uppercase tracking-widest text-gray-500 mb-3">Какие проблемы решает</h4>
                          <ul className="space-y-2 text-gray-300">
                            <li className="flex items-start gap-2">
                              <div className="mt-1.5 w-1.5 h-1.5 bg-purple-500 rounded-full shrink-0" />
                              <span>Высокие затраты времени (6-8 часов на ролик)</span>
                            </li>
                            <li className="flex items-start gap-2">
                              <div className="mt-1.5 w-1.5 h-1.5 bg-purple-500 rounded-full shrink-0" />
                              <span>Необходимость в штате монтажеров и дикторов</span>
                            </li>
                            <li className="flex items-start gap-2">
                              <div className="mt-1.5 w-1.5 h-1.5 bg-purple-500 rounded-full shrink-0" />
                              <span>Сложность масштабирования производства контента</span>
                            </li>
                          </ul>
                        </div>
                      </div>

                      <div className="space-y-6">
                        <div className="p-6 bg-purple-600/10 border border-purple-500/20 rounded-2xl">
                          <h4 className="text-sm font-bold uppercase tracking-widest text-purple-400 mb-4">Бизнес-метрики</h4>
                          <div className="space-y-4">
                            <div>
                              <div className="text-2xl font-bold text-white">-95%</div>
                              <div className="text-xs text-gray-400">Времени на создание (15 мин вместо 8ч)</div>
                            </div>
                            <div>
                              <div className="text-2xl font-bold text-white">-98%</div>
                              <div className="text-xs text-gray-400">Себестоимость одного ролика</div>
                            </div>
                            <div>
                              <div className="text-2xl font-bold text-white">100+</div>
                              <div className="text-xs text-gray-400">Видео в день на одном сервере</div>
                            </div>
                          </div>
                        </div>
                        <div>
                          <h4 className="text-sm font-bold uppercase tracking-widest text-gray-500 mb-3">Кому поможет</h4>
                          <p className="text-gray-300 text-sm leading-relaxed">
                            Онлайн-школам, маркетинговым агентствам, e-commerce и блогерам для массового создания контента.
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-4">
                      <a 
                        href="#contact"
                        onClick={() => setShowDetailsModal(false)}
                        className="flex-1 px-8 py-4 bg-purple-600 hover:bg-purple-700 text-white font-bold rounded-xl transition-all flex items-center justify-center gap-2 shadow-lg shadow-purple-600/20"
                      >
                        <Zap className="w-5 h-5" />
                        Внедрить VidPilot
                      </a>
                      <button 
                        onClick={() => setShowDetailsModal(false)}
                        className="flex-1 px-8 py-4 bg-gray-800 hover:bg-gray-700 text-white font-bold rounded-xl transition-all border border-gray-700 flex items-center justify-center gap-2"
                      >
                        Закрыть
                      </button>
                    </div>
                  </>
                ) : selectedProject === 'cosmetology' ? (
                  <>
                    <div className="flex items-center gap-4 mb-8">
                      <div className="w-12 h-12 bg-rose-600 rounded-2xl flex items-center justify-center">
                        <Lightbulb className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <h3 className="text-2xl md:text-3xl font-bold text-white">Умный бот для косметологии</h3>
                        <p className="text-rose-400 font-medium">Кейс: Автоматизация записи и консультаций</p>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
                      <div className="space-y-6">
                        <div>
                          <h4 className="text-sm font-bold uppercase tracking-widest text-gray-500 mb-3">О проекте</h4>
                          <p className="text-gray-300 leading-relaxed">
                            Интеллектуальная система на базе LLM, которая полностью берет на себя первичную коммуникацию с клиентом. Использует RAG для ответов на вопросы об услугах, противопоказаниях и подборе процедур из базы знаний клиники.
                          </p>
                        </div>
                        <div>
                          <h4 className="text-sm font-bold uppercase tracking-widest text-gray-500 mb-3">Какие проблемы решает</h4>
                          <ul className="space-y-2 text-gray-300">
                            <li className="flex items-start gap-2">
                              <div className="mt-1.5 w-1.5 h-1.5 bg-rose-500 rounded-full shrink-0" />
                              <span>Высокая нагрузка на администраторов и потеря звонков</span>
                            </li>
                            <li className="flex items-start gap-2">
                              <div className="mt-1.5 w-1.5 h-1.5 bg-rose-500 rounded-full shrink-0" />
                              <span>Потеря клиентов из-за долгого ответа в мессенджерах</span>
                            </li>
                            <li className="flex items-start gap-2">
                              <div className="mt-1.5 w-1.5 h-1.5 bg-rose-500 rounded-full shrink-0" />
                              <span>Ошибки при записи и консультации по услугам</span>
                            </li>
                          </ul>
                        </div>
                      </div>

                      <div className="space-y-6">
                        <div className="p-6 bg-rose-600/10 border border-rose-500/20 rounded-2xl">
                          <h4 className="text-sm font-bold uppercase tracking-widest text-rose-400 mb-4">Бизнес-метрики</h4>
                          <div className="space-y-4">
                            <div>
                              <div className="text-2xl font-bold text-white">5 сек.</div>
                              <div className="text-xs text-gray-400">Скорость ответа (было 15-30 мин.)</div>
                            </div>
                            <div>
                              <div className="text-2xl font-bold text-white">+40%</div>
                              <div className="text-xs text-gray-400">Конверсия в запись на прием</div>
                            </div>
                            <div>
                              <div className="text-2xl font-bold text-white">85%</div>
                              <div className="text-xs text-gray-400">Автоматизация рутинных запросов</div>
                            </div>
                          </div>
                        </div>
                        <div>
                          <h4 className="text-sm font-bold uppercase tracking-widest text-gray-500 mb-3">Кому поможет</h4>
                          <p className="text-gray-300 text-sm leading-relaxed">
                            Владельцам косметологических клиник, салонов красоты, медицинских центров и других сервисов с большим потоком однотипных обращений и записей.
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-4">
                      <button
                        onClick={() => { setShowDetailsModal(false); setShowVideoModal(true); }}
                        className="flex-1 px-8 py-4 bg-rose-600 hover:bg-rose-700 text-white font-bold rounded-xl transition-all flex items-center justify-center gap-2"
                      >
                        <Play className="w-5 h-5 fill-white" />
                        Смотреть демо
                      </button>
                      <a
                        href="#contact"
                        onClick={() => setShowDetailsModal(false)}
                        className="flex-1 px-8 py-4 bg-gray-800 hover:bg-gray-700 text-white font-bold rounded-xl transition-all border border-gray-700 flex items-center justify-center gap-2"
                      >
                        Заказать подобное
                      </a>
                    </div>
                  </>
                ) : null}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
