// content/certifications.page.js
//
// Category-wise certificate cards with links, same format as Skills page.
//
// Prototype port (approved): the notice callout, the section head and the
// "How access works" explainer — existing components, site tokens, ported
// copy scrubbed of em dashes (R14). The copy-email action, the mailto chips
// and the verifying CTA band were removed 2026-12-13: the preview panel is
// the route in now, so nothing on this page asks the reader to write first.

import { Hero } from '../components/hero/hero.html.js';
import { Section } from '../components/section/section.html.js';
import { Card } from '../components/card/card.html.js';
import { Viewer } from '../components/viewer/viewer.html.js';
import { esc } from '../universal/dom.js';
import { bySlug } from '../universal/pages.js';

const page = bySlug['certifications'];

const CERTIFICATES = [
  { id: 'alison-2', title: 'Modern Project Management', category: 'Alison', url: 'https://drive.google.com/file/d/1LF7VUeBDDdM9K_ti8Rw2CvWjCnn8uIGb/preview' },
  { id: 'alison-3', title: 'Operations Management, Strategy & Product Design', category: 'Alison', url: 'https://drive.google.com/file/d/1FUCOb97RazRh5U1ked4nvXiv2jxH1m0a/preview' },
  { id: 'alison-4', title: 'Supervision Skills - Managing Groups and Employee Interaction', category: 'Alison', url: 'https://drive.google.com/file/d/1tli75MeQ_hsZCqnKoOFRoD8rM0Fdt3of/preview' },
  /* Anthropic Claude: the 19 certificates from the five learning tracks
     (2026-12-18). `track` is what makes them render as five labelled boxes
     inside this one issuer card instead of a flat chip cloud — it is optional,
     so the other 95 entries have no track. All 19 carry a Drive /preview url
     (2026-12-19), which certLink turns from the disabled "Not linked yet"
     chip into a live View button. 2026-12-20 added Bloomberg's two, UBI,
     Digital Vidya, Google, HP (six in all), Data Analytics' two, TCS iON,
     The Predictive Index, Yourdost, Coursera's seven, the LinkedIn
     card's two Project Management chips, Udemy's eight, Alison's three
     and Forage's fourteen, then SkillUP's one, IIT's two, Open
     University's three, Harvard's four, Aastitva's one, Skilled
     Sapiens, Forevision, the Simchi-Levi supply-chain course and IIM
     U's one: all 114 entries are buttons now. The nine placeholders
     (Coursera, LinkedIn, Udemy, Alison, Forage, Harvard, IIT,
     Open University and SkillUP Certificate 1) were dropped as soon as
     their real certificates arrived. */
  { id: 'anthropic-claude-101', title: 'Claude 101', category: 'Anthropic Claude', track: 'Courses', url: 'https://drive.google.com/file/d/12o_tx6PG3BoCw3Fd9MlujDF39kuGkDhC/preview' },
  { id: 'anthropic-claude-code-101', title: 'Claude Code 101', category: 'Anthropic Claude', track: 'Courses', url: 'https://drive.google.com/file/d/1GGxLslDH8PD6BGnkscp9RZOWSr4wiubM/preview' },
  { id: 'anthropic-claude-platform-101', title: 'Claude Platform 101', category: 'Anthropic Claude', track: 'Courses', url: 'https://drive.google.com/file/d/1FXS9y9F7FPyZeJaAgVjas-SoPtCSuQEF/preview' },
  { id: 'anthropic-claude-cowork', title: 'Introduction to Claude Cowork', category: 'Anthropic Claude', track: 'Courses', url: 'https://drive.google.com/file/d/1UgQIetAvOYQp8fONxksauyTSZQtLtu0e/preview' },

  { id: 'anthropic-code-in-action', title: 'Claude Code in Action', category: 'Anthropic Claude', track: 'Learn the products', url: 'https://drive.google.com/file/d/1VeHE2Vc0TWQJYRF8TBEgD-Gpjstb9fqB/preview' },
  { id: 'anthropic-agent-skills', title: 'Introduction to Agent Skills', category: 'Anthropic Claude', track: 'Learn the products', url: 'https://drive.google.com/file/d/1eYdCJ5Xmv-224L7ungcxrqLuIWUZv50z/preview' },
  { id: 'anthropic-mcp-intro', title: 'Introduction to Model Context Protocol', category: 'Anthropic Claude', track: 'Learn the products', url: 'https://drive.google.com/file/d/1JK9z3pYpwnxAgsPwsTJhPvOCtT3uQ-EA/preview' },
  { id: 'anthropic-sub-agents', title: 'Introduction to Sub-Agents', category: 'Anthropic Claude', track: 'Learn the products', url: 'https://drive.google.com/file/d/1HOVLbPXdQScZ-h_2-bODHu1NelJdqRCw/preview' },
  { id: 'anthropic-mcp-advanced', title: 'Model Context Protocol: Advanced Topics', category: 'Anthropic Claude', track: 'Learn the products', url: 'https://drive.google.com/file/d/1B0TWuQ0tIbkxWC43D1ZvK7tV6d8MLmL7/preview' },

  { id: 'anthropic-fluency-capabilities', title: 'AI Fluency: AI Capabilities & Limitations', category: 'Anthropic Claude', track: 'Become AI fluent', url: 'https://drive.google.com/file/d/1XMFAxYYytcpaPbsbcu1I0l9XJNNNE-G3/preview' },
  { id: 'anthropic-fluency-framework', title: 'AI Fluency: Framework & Foundations', category: 'Anthropic Claude', track: 'Become AI fluent', url: 'https://drive.google.com/file/d/1krNu8mgIlNIji0Qx7Z2uEYydWmQXDnme/preview' },

  { id: 'anthropic-fluency-educators', title: 'AI Fluency for Educators', category: 'Anthropic Claude', track: 'AI Fluency, for your world', url: 'https://drive.google.com/file/d/1fOqNbPdJDloRiCs1snRSQZt7b1auNLvC/preview' },
  { id: 'anthropic-fluency-nonprofits', title: 'AI Fluency for Non-Profits', category: 'Anthropic Claude', track: 'AI Fluency, for your world', url: 'https://drive.google.com/file/d/1f8Ol_4EgbydFIoNd6Q8aJguaW_B14yhM/preview' },
  { id: 'anthropic-fluency-small-business', title: 'AI Fluency for Small Businesses', category: 'Anthropic Claude', track: 'AI Fluency, for your world', url: 'https://drive.google.com/file/d/1cA5N_ov3APBA7BZlxxFdeGpHj14Qef_x/preview' },
  { id: 'anthropic-fluency-students', title: 'AI Fluency for Students', category: 'Anthropic Claude', track: 'AI Fluency, for your world', url: 'https://drive.google.com/file/d/1w1iPNRbQ5_i6VDuhN4PAC4G8VEcKYpEn/preview' },
  { id: 'anthropic-teaching-fluency', title: 'Teaching the AI Fluency Framework', category: 'Anthropic Claude', track: 'AI Fluency, for your world', url: 'https://drive.google.com/file/d/1tHJ8Y_AR6e11tL7R_k5lOG-5G2Isd6af/preview' },

  { id: 'anthropic-bedrock', title: 'Claude with Amazon Bedrock', category: 'Anthropic Claude', track: 'Build with the API', url: 'https://drive.google.com/file/d/1Y6YIVOeUDPnElvpaUM-R6FHrnZch56AH/preview' },
  { id: 'anthropic-api', title: 'Claude with Anthropic API', category: 'Anthropic Claude', track: 'Build with the API', url: 'https://drive.google.com/file/d/1xTzeWqQWlBWNBS27UWP3U5EfDMtxuskh/preview' },
  { id: 'anthropic-vertex', title: 'Claude with Google Vertex AI', category: 'Anthropic Claude', track: 'Build with the API', url: 'https://drive.google.com/file/d/1cYO5EQtDfkGmQqbIvv7xSb73p3rXkkwE/preview' },

  { id: 'bada-1', title: 'Future Ready Students', category: 'Bada Business', url: 'https://drive.google.com/file/d/1C42sLaUH7XznQYzD0-lBYVOuUExJ6WEs/preview' },
  { id: 'baserow-fundamentals', title: 'Baserow Fundamentals', category: 'Data Analytics', issuer: 'Baserow', url: 'https://drive.google.com/file/d/1J1rFmB_8wwzVlgFDVTrHc3CUXo_rA_Uj/preview' },
  { id: 'baserow-advanced', title: 'Baserow Advanced', category: 'Data Analytics', issuer: 'Baserow', url: 'https://drive.google.com/file/d/1R2woU18-c7VK34eMFL9cC1UaYfwc26PR/preview' },
  { id: 'baserow-expert', title: 'Baserow Expert', category: 'Data Analytics', issuer: 'Baserow', url: 'https://drive.google.com/file/d/1fbCFvNs8dHjxOqyWktk7JMG9ytxdsmIb/preview' },
  { id: 'bloomberg-1', title: 'Environment Social Governance', category: 'Finance', issuer: 'Bloomberg', url: 'https://drive.google.com/file/d/1spof_tNMaXJpTkKN7opTV5rjma8jzDka/preview' },
  { id: 'bloomberg-2', title: 'Market Concepts', category: 'Finance', issuer: 'Bloomberg', url: 'https://drive.google.com/file/d/11J5QGFosCN0N7IWgEbqj_rNptiwiR5JK/preview' },
  { id: 'cognitive-1', title: 'Python 101 for Data Science', category: 'Data Analytics', issuer: 'Cognitive Class', url: 'https://drive.google.com/file/d/1fHhSblJ38tNG1I9ArlUWzOwfsTq2OKNF/preview' },
  { id: 'coursera-2', title: 'Communication Strategies for a Virtual Age', category: 'Coursera', url: 'https://drive.google.com/file/d/1djn0h1iUWglRLPHKksCOpg8HBnlmyxlx/preview' },
  { id: 'coursera-3', title: 'IIM A - Leadership Skills', category: 'Coursera', url: 'https://drive.google.com/file/d/17xDncqk9r5E8TjcCyZve0LLRzj2qqXEc/preview' },
  { id: 'coursera-4', title: 'Introduction to R Programming for Data Science', category: 'Coursera', url: 'https://drive.google.com/file/d/1VyeG28Zbn6fcpUuK51wixqtN_7WoDtuR/preview' },
  { id: 'coursera-5', title: 'Marketing Analytics', category: 'Coursera', url: 'https://drive.google.com/file/d/11B14whTeaxYp2Mprl_HgyXjLtN_YA9L5/preview' },
  { id: 'coursera-6', title: 'New Models of Business in Society', category: 'Coursera', url: 'https://drive.google.com/file/d/1EukpLtHu3UI491SvSDoBMUPOm8Ziwz-6/preview' },
  { id: 'coursera-7', title: 'Technical Support Fundamentals', category: 'Coursera', url: 'https://drive.google.com/file/d/1vTi0VVoXf31ysm7RfIrB_FrJZz2AyIcD/preview' },
  { id: 'coursera-8', title: 'The Strategy of Content Marketing', category: 'Coursera', url: 'https://drive.google.com/file/d/14GOEriIs1fWW5xMvVueS-KtVSrH9lM10/preview' },
  { id: 'digital-vidya-1', title: 'Certified Digital Marketing Master Course', category: 'Marketing', issuer: 'Digital Vidya', url: 'https://drive.google.com/file/d/1iEjVeEF-wAvLH7ckrJ9Zst2zf-L9mU6C/preview' },
  { id: 'skilled-sapiens-1', title: 'Sales & Marketing Leadership Program (SMLP)', category: 'Marketing', issuer: 'Skilled Sapiens', url: 'https://drive.google.com/file/d/1XimMblZFHHyzDB3icviNLkLYJVSwzTSV/preview' },
  { id: 'excel-prodigy-1', title: 'Microsoft Advanced Excel Course', category: 'Data Analytics', issuer: 'Excel Prodigy', url: 'https://drive.google.com/file/d/1yf9nxWjjUfsmDV9dqaOXs7Btlpu_A9dC/preview' },
  { id: 'forage-2', title: 'Accenture - Data Analytics and Visualization Virtual Experience', category: 'Forage', url: 'https://drive.google.com/file/d/1EjQ-gZzQXf_fn85H-EkWw4cQsOcQ_Lz2/preview' },
  { id: 'forage-3', title: 'Accenture - Strategy Consulting Virtual Experience', category: 'Forage', url: 'https://drive.google.com/file/d/18PYTxtebEkNx4NIud_b_qN6zBq1uk5oM/preview' },
  { id: 'forage-4', title: 'BCG - Data Science & Analytics Virtual Experience Program', category: 'Forage', url: 'https://drive.google.com/file/d/16i07LoS5HK4bnO2cpGInAeMuh7SPnFv-/preview' },
  { id: 'forage-5', title: 'BCG - Strategy Consulting Virtual Experience Program', category: 'Forage', url: 'https://drive.google.com/file/d/1-ocRo74GHcj38QmTnnomikZNx8h0aBZY/preview' },
  { id: 'forage-6', title: 'Deloitte - Technology Virtual Experience Program', category: 'Forage', url: 'https://drive.google.com/file/d/19OhSU8jc_AU7ECx5QBYWRAly0kWLZAVK/preview' },
  { id: 'forage-7', title: 'Forage - Introduction to Campus Recruitment', category: 'Forage', url: 'https://drive.google.com/file/d/1MvT5er53FGzmgf-b5I1yloVWG1qva-PT/preview' },
  { id: 'forage-8', title: 'Goldman Sachs - Excel Skills for Business Virtual Experience Program', category: 'Forage', url: 'https://drive.google.com/file/d/1HvSle9CN-HAXHxQvqUf7M-1Xz0LMsNEt/preview' },
  { id: 'forage-9', title: 'JPMorgan Chase & Co. - Excel Skills Virtual Experience Program', category: 'Forage', url: 'https://drive.google.com/file/d/1UDOiAOTqg_Wn-FnK6Sk2whpPyCDDw5fj/preview' },
  { id: 'forage-10', title: 'JPMorgan Chase & Co. - Agile Virtual Experience Program', category: 'Forage', url: 'https://drive.google.com/file/d/1ve-d_tHM17tFx_NUN48jwdcLAlCmiKm9/preview' },
  { id: 'forage-11', title: 'KPMG - Data Analytics Consulting Virtual Internship', category: 'Forage', url: 'https://drive.google.com/file/d/14nRzQPdNyZz2dRH45p-GdI2SFeQ4lWvr/preview' },
  { id: 'forage-12', title: 'KPMG - Tax Virtual Experience Program', category: 'Forage', url: 'https://drive.google.com/file/d/18tmppOstYsvHHa__wMEaQpsQenBykLJ4/preview' },
  { id: 'forage-13', title: 'Microsoft - Engineering: Undergraduate & Masters Asia Virtual Experience Program', category: 'Forage', url: 'https://drive.google.com/file/d/1g1amrWxWWZJvSvAAn2elm43Ss3hHUAg_/preview' },
  { id: 'forage-14', title: 'PwC - Power BI Virtual Case Experience', category: 'Forage', url: 'https://drive.google.com/file/d/1aL6Cw_TpuHeEO-DaBaMwiWfXbWNM6Ryp/preview' },
  { id: 'forage-15', title: 'TCS - Data Visualisation: Empowering Business with Effective Insights', category: 'Forage', url: 'https://drive.google.com/file/d/1AgIl3xSDMqXI5Nvjnn8QV0KoiW9UeFXr/preview' },
  { id: 'google-1', title: 'The Fundamentals of Digital Marketing', category: 'Marketing', issuer: 'Google', url: 'https://drive.google.com/file/d/1UgguX5UWzB0BHXUYkYbtpD06ccXzgONN/preview' },
  { id: 'harvard-2', title: 'Mental Health Effects of the COVID-19 Pandemic', category: 'Harvard', url: 'https://drive.google.com/file/d/1IHBifiOAx3jQbi3ASzDT2cMtFpgKEsZn/preview' },
  { id: 'harvard-3', title: 'Introduction to Programming with Python', category: 'Harvard', url: 'https://drive.google.com/file/d/11P88TEjCKw0Hh0w2CphjHS0s4dwAsy9D/preview' },
  { id: 'harvard-4', title: 'Introduction to Databases with SQL', category: 'Harvard', url: 'https://drive.google.com/file/d/1NV3adLrEWMl2xl7zdK8Kz2XCQUZIWN2J/preview' },
  { id: 'harvard-5', title: 'Introduction to Artificial Intelligence with Python', category: 'Harvard', url: 'https://drive.google.com/file/d/1sw8vFuhVuG7G808Bl3d9rCt8agD0t6hf/preview' },
  { id: 'hp-1', title: 'Energy Efficiency - Do More for Less', category: 'HP', url: 'https://drive.google.com/file/d/17bi6vyFs_RDmYmFC5SSMeixRZBlHBXft/preview' },
  { id: 'hp-2', title: 'Hiring Staff', category: 'HP', url: 'https://drive.google.com/file/d/1VH1VK15LBLVB5oFpJmVUfJNkp2MZIF2D/preview' },
  { id: 'hp-3', title: 'Inventory Management', category: 'HP', url: 'https://drive.google.com/file/d/17S60dKzYsuUpVaXg68wyRgu0alD6imWn/preview' },
  { id: 'hp-4', title: 'IT for Business Success', category: 'HP', url: 'https://drive.google.com/file/d/11BpJF4Hidnvmuz8GYk4QlR5T5CA0fy3y/preview' },
  { id: 'hp-5', title: 'Managing Contact Information', category: 'HP', url: 'https://drive.google.com/file/d/14WKO66sjLDDS64prAyxN_qmGubOPnMUe/preview' },
  { id: 'hp-6', title: 'Maximizing Capacity', category: 'HP', url: 'https://drive.google.com/file/d/1uSHKbIzJhMu0Qct7venjjma2OSTVCy3Q/preview' },
  { id: 'iirs-isro-1', title: 'Overview of Free and Open Source Software for Geospatial Technology (FOSS4G)', category: 'Data Analytics', issuer: 'IIRS & ISRO', url: 'https://drive.google.com/file/d/1gObJPutw6nGFzKj8xKBxXrrPmkMQvRak/preview' },
  { id: 'iit-2', title: 'IIT Bombay - Radiance\'18', category: 'IIT', url: 'https://drive.google.com/file/d/1c1o-7Krye16x41EeQaRBAsBnRcGWHPkY/preview' },
  { id: 'iit-3', title: 'IIT Delhi eDC, IIM C, MDI Consulting Masterclass', category: 'IIT', url: 'https://drive.google.com/file/d/15_BccrRlkGq-_-enQEzw3DTqOtOl6oZm/preview' },
  { id: 'insideiim-1', title: 'AltUni Masterklass on Business Analytics', category: 'InsideIIM', url: 'https://drive.google.com/file/d/132RCXePx-s7KPO_i35adZKE6SwVhyqvi/preview' },
  { id: 'iscea-1', title: 'Certified Lean Six Sigma Green Belt (CLSSGB)', category: 'Operations', issuer: 'ISCEA', url: 'https://drive.google.com/file/d/1-La3dH9nxeNxWawKnMGLPpBKPVqdiZCM/preview' },
  { id: 'keka-ai-hr', title: 'AI in HR', category: 'HR', issuer: 'Keka Academy', url: 'https://drive.google.com/file/d/10et2dzHxJvIvxfVDTZhC5BMfZoLE_RDR/preview' },
  { id: 'keka-comp', title: 'Compensation & Benefits', category: 'HR', issuer: 'Keka Academy', url: 'https://drive.google.com/file/d/1vA9vjrgHqPi2lQMQ7ByldcYs0VfqY25K/preview' },
  { id: 'keka-core-hr', title: 'Core HR', category: 'HR', issuer: 'Keka Academy', url: 'https://drive.google.com/file/d/1EFinTKPpAJcQI1QL7VoEBsStnRA_-Chl/preview' },
  { id: 'keka-hr-generalist', title: 'HR Generalist', category: 'HR', issuer: 'Keka Academy', url: 'https://drive.google.com/file/d/1EusLxUKacdD7QuDHUokoorGkYgiWegvH/preview' },
  { id: 'keka-india-payroll', title: 'India Payroll', category: 'HR', issuer: 'Keka Academy', url: 'https://drive.google.com/file/d/1WBKx7U_bZ4HTIPb8rDgTwnKmHhEuS45S/preview' },
  { id: 'keka-ats', title: 'Keka ATS', category: 'HR', issuer: 'Keka Academy', url: 'https://drive.google.com/file/d/1R87ZCk96efZNTvLELGTBeX8plMrKmaI8/preview' },
  { id: 'keka-people-analytics', title: 'People Analytics', category: 'HR', issuer: 'Keka Academy', url: 'https://drive.google.com/file/d/1UQiH3uJqwPl8G7VAEoif6eXpZ1xqPJtv/preview' },
  { id: 'keka-posh', title: 'POSH', category: 'HR', issuer: 'Keka Academy', url: 'https://drive.google.com/file/d/1jm5ZZQxM5IfG-rUelZhfNRMyfgB3IH32/preview' },
  { id: 'nasba-pm', title: 'Project Management (NASBA)', category: 'Operations', issuer: 'LinkedIn', url: 'https://drive.google.com/file/d/1QL0CxswFMJf9U-ttRVjzmjN_oOQbyZ7b/preview' },
  { id: 'pmi-pm', title: 'Project Management (PMI)', category: 'Operations', issuer: 'LinkedIn', url: 'https://drive.google.com/file/d/1EMevvzIA2YQgrfb7TtB3oJUv0kNQY5gC/preview' },
  { id: 'simchi-levi-1', title: 'AI-powered Supply Chains', category: 'Operations', issuer: 'IIM M, BITS, MIT Professor David Simchi-Levi', url: 'https://drive.google.com/file/d/1q-SnyX2wBzX2YIWX3WlERQAa_NbSAMCw/preview' },
  { id: 'master-of-project-1', title: 'CAPM Training', category: 'Operations', issuer: 'Master of Project Academy', url: 'https://drive.google.com/file/d/1Ftzku83Xt-ywylUTDn5aBGw5yheQnoQ8/preview' },
  { id: 'n8n-101', title: '[N8N101] Essentials Your First Workflows', category: 'n8n', url: 'https://drive.google.com/file/d/1K2N3Ih3omD7LMV8Z1Hmi1Y-lhzDd9BVr/preview' },
  { id: 'n8n-102', title: '[N8N102] Integrations API & connected workflows', category: 'n8n', url: 'https://drive.google.com/file/d/1FbhTNpha1UPkXPvIWyn7ysgBnd3C8zVD/preview' },
  { id: 'n8n-103', title: '[N8N103] In Practices AI, Testing & Best Practices', category: 'n8n', url: 'https://drive.google.com/file/d/1T10SBzlVFFyaX2DT2jclAEZzy6CAT9IX/preview' },
  { id: 'n8n-qs101', title: '[QS101] Quickstart', category: 'n8n', url: 'https://drive.google.com/file/d/1NIsLcuM1x6y3YS3JWEys87K8YBxiUNam/preview' },
  { id: 'ncs-microsoft-1', title: 'MS-Excel', category: 'Data Analytics', issuer: 'NCS & Microsoft', url: 'https://drive.google.com/file/d/1kD92O_ANbyhJnqFczDHdX2vIDoFTyRNF/preview' },
  { id: 'ncs-microsoft-2', title: 'Power BI', category: 'Data Analytics', issuer: 'NCS & Microsoft', url: 'https://drive.google.com/file/d/1-slaMFYQcEblM-dGyEUPZq3wfBXdjOqN/preview' },
  { id: 'open-university-2', title: 'Project Governance and Project Management Office (PMO)', category: 'Open University', url: 'https://drive.google.com/file/d/1pqwPKeaoaLdTr05MrLvkYpt_w1xD2q4c/preview' },
  { id: 'open-university-3', title: 'Getting started with SPSS', category: 'Open University', url: 'https://drive.google.com/file/d/1_LiRFFlnyj7SvLwQILFcO_EeVPPTvzJD/preview' },
  { id: 'open-university-4', title: 'Supply Chain Sustainability', category: 'Open University', url: 'https://drive.google.com/file/d/1OEtdt1jGQaCbhB-4JIeViehv8e5knywR/preview' },
  { id: 'openai-1', title: 'Pathway Completion Certificate Apply AI at Work', category: 'OpenAI ChatGPT', url: 'https://drive.google.com/file/d/12A_n4Nn9MCGsvuvmGWloVKDckWwSnhc7/preview' },
  { id: 'restroworks-billing-admin', title: 'Billing Admin Configurations', category: 'Operations', issuer: 'Restroworks', url: 'https://drive.google.com/file/d/19H76h3JzoHnDvKrGnyXLSxP8VCeVGA_M/preview' },
  { id: 'restroworks-billing-ops', title: 'Billing Operations', category: 'Operations', issuer: 'Restroworks', url: 'https://drive.google.com/file/d/1I9xHyiA7kHxUaA99WeJPEZqaSHwZd8ti/preview' },
  { id: 'restroworks-billing-inv', title: 'Billing Inventory', category: 'Operations', issuer: 'Restroworks', url: 'https://drive.google.com/file/d/1_glvXqOfTVVVbfLPQ6dinHt7qBybU9s7/preview' },
  { id: 'restroworks-inv-admin', title: 'Inventory Admin Configurations', category: 'Operations', issuer: 'Restroworks', url: 'https://drive.google.com/file/d/16qN2AANh_oX1fZBeyJjT6frEz0XEhLhf/preview' },
  { id: 'restroworks-inv-ops', title: 'Inventory Operations', category: 'Operations', issuer: 'Restroworks', url: 'https://drive.google.com/file/d/1dSgWzDyiF_5X8GBhupP1mBstU5JZl6Us/preview' },
  { id: 'restroworks-inv-reports', title: 'Inventory Reports', category: 'Operations', issuer: 'Restroworks', url: 'https://drive.google.com/file/d/1msAkCx8xteZEY5mnOeNT9wH7W7D0Yuux/preview' },
  { id: 'sap-1', title: 'Discovering End-to-End Business Processes for the Intelligent Enterprise', category: 'Operations', issuer: 'SAP', url: 'https://drive.google.com/file/d/13ux5ChSHHSkn3zzmBCmfttAmqiY-zkXN/preview' },
  { id: 'skillup-2', title: 'Introduction to Six Sigma', category: 'SkillUP', url: 'https://drive.google.com/file/d/15ZUyx_ztdKd7d5RI9gVIrvc6Lpl55nY0/preview' },
  { id: 'tcs-ion-1', title: 'Knockdown the Lockdown', category: 'TCS iON', url: 'https://drive.google.com/file/d/1phqAvG2G3k9OrzjAkmT7QLhd2xK3nEj0/preview' },
  { id: 'predictive-index-1', title: 'Talent Optimization Leadership Certification', category: 'The Predictive Index', url: 'https://drive.google.com/file/d/1i2ZmCwly8IJz7Z_0T0-H9LE6QwmtmKyZ/preview' },
  { id: 'ubi-1', title: 'Vigilance', category: 'Finance', issuer: 'UBI', url: 'https://drive.google.com/file/d/1Qtk1hRKSUhwIJPzLyE17WZhxNQI3c_ro/preview' },
  { id: 'forevision-1', title: 'Capital Market - Technical Analysis', category: 'Finance', issuer: 'Forevision', url: 'https://drive.google.com/file/d/1A3HZe9cxfyLd2fDMi3RoSeoAQ8MKic2O/preview' },
  { id: 'udemy-2', title: 'Adobe Illustrator CC 2020 MasterClass', category: 'Udemy', url: 'https://drive.google.com/file/d/1FJL4kpwlvctmcjnKb-PK85lGfWuSZX58/preview' },
  { id: 'udemy-3', title: 'Adobe Photoshop Ultimate Guide', category: 'Udemy', url: 'https://drive.google.com/file/d/1GeAjkk_kt2g_sKYpeZr8aiPvdBTvHaly/preview' },
  { id: 'udemy-4', title: 'Complete Photography- 21 Courses in 1 [Beginner to Expert]', category: 'Udemy', url: 'https://drive.google.com/file/d/1v-ZOOxHGpQA3QeHR8nSvRMYODrXl4w6t/preview' },
  { id: 'udemy-5', title: 'Data Analytics Essentials with Power BI', category: 'Udemy', url: 'https://drive.google.com/file/d/13anE_Q9zvtq-wVYlp6flUdaTc4ZZgrtA/preview' },
  { id: 'udemy-6', title: 'Marketing Analytics - Forecasting Models with Excel', category: 'Udemy', url: 'https://drive.google.com/file/d/1TojE4ubY6uYG_s8PTwNgfxpulnPPN8xX/preview' },
  { id: 'udemy-7', title: 'Mastering The Complete Agile Scrum Master Workshop', category: 'Udemy', url: 'https://drive.google.com/file/d/1-wyTzE4B-x9412H8E8hDW3GVIBBu5rpy/preview' },
  { id: 'udemy-8', title: 'Product Scrum Product Owner (PSPO)', category: 'Udemy', url: 'https://drive.google.com/file/d/1y_pZJZGcTTJ9NWWLFp4_GiMDD-J4v4DK/preview' },
  { id: 'udemy-9', title: 'Swift iOS 12', category: 'Udemy', url: 'https://drive.google.com/file/d/1ge2OaAlKaNrOh6EGlqle6y9epbEab96e/preview' },
  { id: 'yourdost-1', title: 'Hope Provider', category: 'Yourdost', url: 'https://drive.google.com/file/d/1ZFNK3km1ulIDfgwx8ydfTe19a2o9BnlQ/preview' },
  { id: 'aastitva-1', title: 'Aastitva', category: 'Aastitva', url: 'https://drive.google.com/file/d/17zeW2mXdnlHIIT5cLTJ8-yCRvAAS_5fy/preview' },
  { id: 'iim-u-1', title: 'CSR Donations', category: 'IIM U', url: 'https://drive.google.com/file/d/10agOjFxMcAlvgnX4-9YMwUO6E99532ln/preview' },
];

const CATEGORIES = [...new Set(CERTIFICATES.map(c => c.category))];

// Themed sections. Each names the platform categories that sit under it, so a
// reader looking for one domain (say AI) finds every relevant platform together
// instead of scanning all 24 cards. A platform appears in exactly one section.
const SECTIONS = [
  { title: 'AI & Automation',
    desc: 'AI assistants and workflow-automation tools.',
    cats: ['Anthropic Claude', 'OpenAI ChatGPT', 'n8n'] },
  { title: 'Business & Management',
    desc: 'HR, operations, finance, marketing, data and management-training platforms.',
    cats: ['HR', 'Operations', 'Finance', 'Marketing', 'Data Analytics', 'Bada Business', 'InsideIIM'] },
  { title: 'Software & Technology',
    desc: 'Technology and IT-services platforms.',
    cats: ['HP', 'TCS iON'] },
  { title: 'People & Behavior',
    desc: 'Behavioral-assessment and wellbeing credentials.',
    cats: ['The Predictive Index', 'Yourdost', 'Aastitva', 'IIM U'] },
  { title: 'Academic & General',
    desc: 'Multi-topic platforms that span many subjects.',
    cats: ['Coursera', 'Udemy', 'Alison', 'Forage', 'SkillUP', 'Harvard', 'IIT', 'Open University'] },
];

/* Every chip with a url opens that certificate in the page's viewer overlay
   (Option 1 + overlay decision, 2026-12-13). The mailto branch was removed
   the same day the panel became the route in (user decision 2026-12-13): no
   url means the chip is a plain label, not a request. As of 2026-12-20
   every one of the 114 entries carries a Drive /preview url
   (the 19
   Anthropic track certificates, OpenAI ChatGPT, the four n8n courses, the
   batches shared 2026-12-19, then Bloomberg's two, UBI, Digital Vidya,
   Google, HP (six in all), Data Analytics' two, TCS iON, The Predictive
   Index, Yourdost, Coursera's seven, the LinkedIn card's two Project
   Management chips, Udemy's eight, Alison's three, Forage's fourteen,
   SkillUP's one, IIT's two, Open University's three, Harvard's four,
   Aastitva's one, Skilled Sapiens, Forevision, the Simchi-Levi
   supply-chain course and IIM U's one (all on 2026-12-20) and render as
   viewer buttons. The label branch below stays for any future cert
   shared without a link; filling `url` is still the whole upgrade. */
const CHIP = 'display:inline-block;padding:.4rem .9rem;font-size:.85rem;font-weight:500;color:var(--color-accent);background:var(--color-accent-soft);border-radius:var(--radius-2);border:1px solid var(--color-accent);text-decoration:none;cursor:pointer';
const CHIP_IDLE = 'display:inline-block;padding:.4rem .9rem;font-size:.85rem;font-weight:500;color:var(--card-muted);background:transparent;border-radius:var(--radius-2);border:1px solid var(--color-border)';
/* Pending state for the 19 Anthropic certificates (2026-12-18). A real,
   honest, disabled button rather than an inert label: the contract
   proofAction() states in universal/docs.js, reused verbatim rather than
   written a second time (R1). Accent-soft fill under a dashed accent border
   reads as "button, link not landed yet". `disabled` keeps it out of the tab
   order: nobody should tab to a control that cannot fire. Filling `url` is
   the whole upgrade, the branch above already carries data-view for the
   delegated listener in viewer.js. */
const CHIP_PENDING = 'display:inline-block;padding:.4rem .9rem;font-size:.85rem;font-weight:500;color:var(--color-text-muted);background:var(--color-accent-soft);border-radius:var(--radius-2);border:1px dashed var(--color-accent);cursor:not-allowed';
/* Three states, because one function serves all 24 categories: a link that
   exists opens, a link that is promised (only the 19 tracked entries are
   promised one) renders as the pending button, and everything else stays a
   plain label. Promising a button to the other 31 would advertise a file
   nobody said was coming. */
const certLink = c => c.url
  ? `<button type="button" data-view="${esc(c.url)}" data-view-title="${esc(c.title)}" style="${CHIP}">${esc(c.title)}</button>`
  : c.track
    ? `<button type="button" disabled aria-disabled="true" title="Not linked yet" style="${CHIP_PENDING}">${esc(c.title)}</button>`
    : `<span style="${CHIP_IDLE}">${esc(c.title)}</span>`;

/* The five learning-track boxes inside the Anthropic Claude card (2026-12-18).
   SPANS with a display property, never <div>/<h4>: .card__desc is a <p>, and
   flow content in there is torn out by the parser — the trap skills.page.js
   already documents ("span, not div"). Switching the flat chips container to
   a span too repairs the 32 nests this page was shipping invalid.

   The boxes are deliberately NOT <details>. The runtime filter only ever
   opens the card's own disclosure, so a collapsible box would sit closed over
   a certificate that search had already matched — the box has to be open the
   moment its card is. */
const TRACK = 'display:flex;flex-direction:column;gap:.5rem;padding:.7rem .85rem;border:1px solid var(--color-border);border-radius:var(--radius-2);background:var(--color-surface-alt)';
const TRACK_NAME = 'font-size:.72rem;font-weight:700;letter-spacing:.07em;text-transform:uppercase;color:var(--color-text-muted)';
const CHIPS = 'display:flex;flex-wrap:wrap;gap:.5rem';

const categoryCard = cat => {
  const certs = CERTIFICATES.filter(c => c.category === cat);
  // Order of first appearance, so the tracks read 1..5 rather than A..Z.
  const tracks = [...new Set(certs.map(c => c.track).filter(Boolean))];
  // Issuer sub-cards (user decision 2026-12-20): the three department
  // cards (HR, Operations, Data Analytics) group their chips under the
  // issuing platform name, reusing the track box above verbatim (R1).
  // A cert carrying neither field still renders in a plain row below
  // rather than falling out of the card.
  const issuers = [...new Set(certs.map(c => c.issuer).filter(Boolean))];
  const group = (names, key) => `<span style="display:flex;flex-direction:column;gap:.5rem">${
    names.map(n => `<span style="${TRACK}"><span style="${TRACK_NAME}">${esc(n)}</span>` +
      `<span style="${CHIPS}">${certs.filter(c => c[key] === n).map(certLink).join('')}</span></span>`
    ).join('')}</span>`;
  const orphans = certs.filter(c => !c.issuer && !c.track);
  const desc = issuers.length
    ? group(issuers, 'issuer') +
      (orphans.length ? `<span style="${CHIPS}">${orphans.map(certLink).join('')}</span>` : '')
    : tracks.length
      ? group(tracks, 'track')
      : `<span style="${CHIPS}">${certs.map(certLink).join('')}</span>`;
  return Card.html({
    title: cat,
    desc,
    meta: `${certs.length} certificate${certs.length !== 1 ? 's' : ''}`,
    level: 3,
    variant: 'row',
  });
};

// One themed section: a heading (h2, above the h3 card titles) plus its own
// grid of platform cards. Each card carries the searchable text of every
// certificate under it, so a search still reaches an individual certificate by
// name even though the card is titled by platform.
const sectionGroup = s => {
  const cards = s.cats.map(cat => {
    const certs = CERTIFICATES.filter(c => c.category === cat);
    // The section title and blurb ride every card's searchable text too, so
    // "management-training" reaches Business & Management even though no card body says it.
    // The TRACK rides too: "learn the products" has to open this card even
    // though no certificate title contains those words.
    const findText = [...certs.map(c => `${c.title} ${c.category} ${c.issuer || ''} ${c.track || ''}`), `${s.title} ${s.desc}`].join(' ').toLowerCase();
    return `<div class="docfinder__item" data-find="${findText}">${categoryCard(cat)}</div>`;
  }).join('');
  const platforms = `${s.cats.length} platform${s.cats.length !== 1 ? 's' : ''}`;
  const n = s.cats.reduce((sum, cat) => sum + CERTIFICATES.filter(c => c.category === cat).length, 0);
  const count = `${n} certificate${n !== 1 ? 's' : ''}`;
  /* A collapsible bar, collapsed by default (Batch 5): eight permanently
     open sections buried the cards under eight headings. The heading nests
     inside <summary> — the card component's own disclosure contract, valid
     per the HTML spec — and the runtime filter opens a bar only while its
     cards hold a match, restoring the reader's own choice when it clears. */
  return `<section class="docfinder__group">
  <details class="docfinder__groupdisc">
    <summary class="docfinder__grouphead">
      <h2 class="docfinder__grouptitle">${s.title}</h2>
      <span class="docfinder__groupmeta">${platforms} · ${count}</span>
    </summary>
    <div class="docfinder__groupbody">
      <p class="docfinder__groupdesc">${s.desc}</p>
      <div class="docfinder__grid l-grid">${cards}</div>
    </div>
  </details>
</section>`;
};

const notice = Card.html({
  variant: 'flat notice',
  icon: 'shield',
  title: 'Certificates, listed by issuer',
  desc: `Every certificate is listed under its issuer. Where a file carries a preview, its chip opens the file in the panel on this page; the rest stay listed by name until their files are published.`,
});

export const head = { title: page.title, desc: page.desc };

export const body = () => `
${Hero.html({
  variant: 'page compact',
  eyebrow: 'Profile',
  title: 'Certifications',
  lead: `${SECTIONS.length} sections, ${CATEGORIES.length} categories. Pick a section, then a category card.`,
})}

${Section.html({
  variant: 'flush',
  body: notice,
})}

${Section.html({
  variant: 'tight',
  title: 'All certificates',
  lead: 'Open a category, or search by issuer or skill.',
  body: `<div class="docfinder docfinder--rows" data-finder="certs">
  <div class="docfinder__search">
    <label class="u-visually-hidden" for="certs-filter">Search certificates</label>
    <div class="docfinder__box">
      <span class="docfinder__icon" aria-hidden="true">
        <svg width="1.05em" height="1.05em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.35-4.35"/></svg>
      </span>
      <input class="docfinder__input" id="certs-filter" type="search"
             placeholder="Search certificates (press /)" autocomplete="off" spellcheck="false">
    </div>
    <p class="docfinder__count" role="status" aria-live="polite"></p>
  </div>
  ${SECTIONS.map(sectionGroup).join('')}
  <p class="docfinder__empty" hidden>Nothing matches that.</p>
</div>`,
})}

${Section.html({
  variant: 'surface',
  title: 'How access works',
  body: `
    <ol class="steps">
      <li>
        <h3>Pick what you need</h3>
        <p>Search by issuer or skill, or open a category and read what each one covers.</p>
      </li>
      <li>
        <h3>Open it in the panel</h3>
        <p>A certificate with a preview opens right here from its own chip, in place, no new tab.</p>
      </li>
      <li>
        <h3>Verify it independently</h3>
        <p>The file carries its own issuer and date, so it stands on its own rather than on my word.</p>
      </li>
    </ol>`,
})}

${Viewer.html()}
`;
