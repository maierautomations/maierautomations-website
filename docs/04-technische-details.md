# Maier Automations - Technische Dokumentation

## TECH STACK ÜBERSICHT

| Komponente | Technologie | Zweck |
|------------|-------------|-------|
| Workflow-Engine | n8n | Automatisierung & Orchestrierung |
| Hosting | Hostinger VPS / n8n Cloud | Server-Infrastruktur |
| KI-Modelle | OpenAI, Anthropic | Textverarbeitung, Agenten |
| Vektor-DB | Pinecone, Qdrant | RAG-Systeme |
| Datenbank | PostgreSQL | n8n Datenspeicherung |

---

## N8N

### Was ist n8n?
- Open-Source Workflow Automation Platform
- Visual Editor (No-Code / Low-Code)
- 400+ native Integrationen
- Selbst-hostbar (wichtig für DSGVO)
- Entwickelt von n8n GmbH (Berlin)

### Warum n8n?
1. **DSGVO:** Selbst-hostbar auf deutschen Servern
2. **Flexibilität:** Code-Nodes für komplexe Logik
3. **Kosten:** Open Source, keine Pro-Execution-Fees
4. **Community:** 7.000+ Templates, aktive Community
5. **Integrationen:** Von CRM bis KI-Modelle

### n8n Versionen

| Version | Preis | Für wen |
|---------|-------|---------|
| Community (Self-Hosted) | Kostenlos | Volle Kontrolle |
| n8n Cloud Starter | €20/Mo | Kleine Teams |
| n8n Cloud Pro | €50/Mo | Wachsende Teams |
| n8n Enterprise | Auf Anfrage | Große Unternehmen |

---

## HOSTING-OPTIONEN

### Option 1: n8n Cloud

**Setup:**
1. Account auf n8n.io erstellen
2. Workspace anlegen
3. Workflows importieren/erstellen
4. Credentials einrichten

**Vorteile:**
- ✅ Schneller Start (5 Minuten)
- ✅ Updates automatisch
- ✅ Kein Server-Management
- ✅ EU-Server verfügbar

**Nachteile:**
- ❌ Laufende Kosten (~€30-50/Mo)
- ❌ Weniger Kontrolle
- ❌ Abhängigkeit von n8n

**Kosten für Kunden:** ~€30/Mo direkt an n8n

---

### Option 2: Hostinger Self-Hosted

**Warum Hostinger?**
- 1-Click n8n Template
- Rechenzentrum in Frankfurt
- Guter Preis (ab ~€5/Mo)
- 24/7 Support

**Server-Spezifikationen:**

| Plan | RAM | vCPU | Storage | Preis | Empfohlen für |
|------|-----|------|---------|-------|---------------|
| KVM 1 | 4 GB | 2 | 50 GB | ~€5/Mo | 1-3 Workflows |
| KVM 2 | 8 GB | 2 | 100 GB | ~€7/Mo | Agents, mehr Workflows |
| KVM 4 | 16 GB | 4 | 200 GB | ~€15/Mo | Enterprise |

**Setup-Prozess:**

```
1. Hostinger VPS bestellen
   └── Plan: KVM 1 oder KVM 2
   └── Standort: Germany (Frankfurt) ← WICHTIG!
   └── Template: Ubuntu 24.04 with n8n

2. Domain einrichten
   └── Subdomain: n8n.kunde.de oder kunde.maier-automations.de
   └── A-Record → Server-IP

3. SSL aktivieren
   └── Via Hostinger hPanel oder Certbot

4. n8n konfigurieren
   └── WEBHOOK_URL setzen
   └── Admin-Account erstellen

5. Backup aktivieren
   └── Hostinger Auto-Backup (~€6/Mo) oder manuell
```

**Vorteile:**
- ✅ Volle Datenkontrolle
- ✅ DSGVO: Deutscher Server
- ✅ Keine laufenden Kosten an n8n
- ✅ "Eigener Server" als Verkaufsargument

**Nachteile:**
- ❌ Mehr Setup-Aufwand
- ❌ Updates manuell
- ❌ Server-Wartung notwendig

---

## KI-MODELLE

### OpenAI

| Modell | Anwendung | Kosten (ca.) |
|--------|-----------|--------------|
| GPT-4o | Komplexe Analyse, Coding | $5/1M Input, $15/1M Output |
| GPT-4o-mini | Standard-Aufgaben | $0.15/1M Input, $0.60/1M Output |
| GPT-4 Turbo | Legacy, stabil | $10/1M Input, $30/1M Output |

**Wann GPT-4o?**
- Komplexe Entscheidungen
- Lange Dokumente analysieren
- Coding-Aufgaben

**Wann GPT-4o-mini?**
- Einfache Klassifizierung
- Kurze Antworten
- Hohe Volumina (kosteneffizient)

### Anthropic Claude

| Modell | Anwendung | Kosten (ca.) |
|--------|-----------|--------------|
| Claude 3.5 Sonnet | Komplexe Aufgaben | $3/1M Input, $15/1M Output |
| Claude 3.5 Haiku | Schnelle Antworten | $0.25/1M Input, $1.25/1M Output |

**Wann Claude?**
- Sehr lange Kontexte (200k Tokens)
- Nuancierte Antworten
- Deutsche Sprache (oft besser als GPT)

### Lokale Modelle (Optional)

| Modell | Anwendung | Voraussetzung |
|--------|-----------|---------------|
| Llama 3 | Allgemein | GPU-Server |
| Mistral | Schnell, effizient | GPU-Server |

**Wann lokal?**
- Strenge Datenschutz-Anforderungen
- Hohe Volumina (Kostenersparnis)
- Offline-Fähigkeit benötigt

---

## RAG-SYSTEME (Retrieval Augmented Generation)

### Komponenten

```
Dokumente → Chunking → Embedding → Vektor-DB → Retrieval → LLM → Antwort
```

### Vektor-Datenbanken

| DB | Hosting | Preis | Empfohlen für |
|----|---------|-------|---------------|
| Pinecone | Cloud | Free Tier, dann $70/Mo+ | Produktion, einfach |
| Qdrant | Self-Hosted | Kostenlos | DSGVO, Kontrolle |
| Supabase pgvector | Cloud/Self | Free Tier verfügbar | Wenn Supabase eh genutzt |

### Best Practices RAG

1. **Chunk-Größe:** 500-1000 Tokens optimal
2. **Overlap:** 10-20% zwischen Chunks
3. **Embedding-Modell:** text-embedding-3-small (OpenAI) oder multilingual
4. **Top-K:** 3-5 relevante Chunks retrieven
5. **Re-Ranking:** Optional für bessere Qualität

---

## SICHERHEIT

### Server-Härtung (Hostinger)

```bash
# SSH Key Auth aktivieren
# Passwort-Auth deaktivieren in /etc/ssh/sshd_config
PasswordAuthentication no

# Firewall
ufw allow 22    # SSH
ufw allow 80    # HTTP
ufw allow 443   # HTTPS
ufw enable

# Fail2ban (optional)
apt install fail2ban
```

### n8n Security

- Starkes Admin-Passwort
- 2FA aktivieren (wenn verfügbar)
- Webhook-URLs nicht erraten lassen
- Credentials verschlüsselt speichern
- Regelmäßige Updates

### DSGVO-Compliance

**Technisch:**
- Server in Deutschland (Frankfurt)
- Verschlüsselung in Transit (SSL/TLS)
- Verschlüsselung at Rest (Disk Encryption)
- Regelmäßige Backups (7-30 Tage)
- Zugriffslogs

**Organisatorisch:**
- AVV mit jedem Kunden
- Dokumentierte Prozesse
- Löschkonzept

---

## WARTUNG

### Wöchentlich (15-30 Min pro Kunde)

- [ ] Workflow-Executions prüfen (Fehler?)
- [ ] Error-Logs durchsehen
- [ ] Performance-Check (CPU/RAM)

### Monatlich (1-2h pro Kunde)

- [ ] n8n Update einspielen
- [ ] Server-Updates (apt upgrade)
- [ ] Backup-Test (Restore testen)
- [ ] SSL-Zertifikat prüfen

### Quartalsweise

- [ ] Performance-Review mit Kunde
- [ ] Optimierungsvorschläge
- [ ] Security-Audit

---

## NÜTZLICHE BEFEHLE

### Docker (n8n auf Hostinger)

```bash
# Status prüfen
docker ps

# Logs anzeigen
docker logs n8n
docker logs -f n8n  # Live

# Neustart
docker restart n8n

# Update
docker pull n8nio/n8n:latest
docker stop n8n
docker rm n8n
# Container neu starten mit neuem Image

# Backup (n8n Daten)
docker exec n8n n8n export:workflow --all --output=/backup/workflows.json
```

### Server

```bash
# System-Info
htop           # CPU/RAM live
df -h          # Speicherplatz
free -m        # RAM

# Updates
apt update && apt upgrade -y

# Firewall
ufw status
```
