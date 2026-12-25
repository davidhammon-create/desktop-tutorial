import type { Chapter } from "@/lib/types";

export const chapter: Chapter = {
  slug: "github",
  title: "GitHub",
  subtitle: "Accounts, Repos, Clone, Commit, Branch, Pull Request, Issues – so läuft echte Zusammenarbeit",
  section: "code",
  order: 13,
  minutes: 24,
  tags: ["github", "git", "repo", "commit", "branch", "pull request", "PR", "issue", "clone", "gitlab", "bitbucket"],
  summary:
    "Git speichert Versionen. GitHub (und GitLab, Bitbucket, Origin) sind die Plattformen drumherum: Sichtbarkeit, Diskussion, Review, Automatisierung.",
  blocks: [
    { type: "p", text: "Stell dir ein Schulheft vor, in dem niemand radieren darf. Jede Änderung ist eine neue Seite mit Datum und Namen. Git ist dieses Heft auf dem Computer. GitHub ist die Bibliothek, in der viele Hefte liegen, und in der Leute Zettel („Issues“) und Bitten („Pull Requests“) hinterlassen." },
    { type: "figure", name: "github-flow", caption: "Der Alltagspfad: Repository → Branch → Commits → Pull Request → Review → Merge." },
    { type: "h2", id: "account", text: "Account und Sicherheitsminimum" },
    {
      type: "steps",
      items: [
        { title: "Account anlegen", body: "github.com, sinnvolle Nutzername-Wahl (der taucht in Commits auf). Mail, die du in 10 Jahren noch liest." },
        { title: "2FA einschalten", body: "Zwei-Faktor. Ohne das ist ein geklautes Passwort dein ganzes Lebenswerk." },
        { title: "SSH oder HTTPS", body: "SSH-Key am Rechner erzeugen, öffentlichen Teil bei GitHub hinterlegen. Cursor und Git Desktop können das führen." },
        { title: "gitignore kennen", body: ".env, node_modules, Keys, große Videos gehören nicht ins Repo." },
      ],
    },
    { type: "h2", id: "woerter", text: "Die Wörter, ohne die nichts geht" },
    {
      type: "kvs",
      items: [
        { key: "Repository (Repo)", value: "Ein Projektordner plus Geschichte. Kann öffentlich oder privat sein." },
        { key: "Clone", value: "Eine vollständige Kopie auf deinen Rechner. Danach arbeitest du offline, bis du pushst." },
        { key: "Commit", value: "Ein Schnappschuss mit Nachricht. Klein und thematisch halten." },
        { key: "Branch", value: "Ein Abzweig: „ich baue die Suche“, während main weiter das Stabile ist." },
        { key: "Push / Pull", value: "Hochladen / herunterladen der Commits." },
        { key: "Fork", value: "Deine Kopie eines fremden Repos unter deinem Account. Typisch für Open Source." },
        { key: "Pull Request (PR)", value: "Bitte: nimm meinen Branch in deinen auf. Hier passiert Review." },
        { key: "Issue", value: "Ein Ticket: Bug, Idee, Aufgabe. Kein Code, sondern Gespräch." },
        { key: "Merge", value: "Zweige zusammenführen. Manchmal mit Konflikten, die Menschen lösen." },
      ],
    },
    { type: "h2", id: "alltag", text: "Der Alltagsablauf (GitHub Flow)" },
    {
      type: "steps",
      items: [
        { title: "main aktuell holen", body: "git pull origin main – oder in GitHub Desktop „Fetch“ / „Pull“." },
        { title: "Branch bauen", body: "git checkout -b fix/such-typo – Name sagt die Absicht." },
        { title: "Ändern, dann committen", body: "Nur die Dateien der Absicht. Message wie „Suche: Umlaute in der Volltextsuche falten“." },
        { title: "Push", body: "git push -u origin HEAD. GitHub zeigt einen Knopf „Compare & pull request“." },
        { title: "PR beschreiben", body: "Was, warum, wie getestet. Screenshots, wenn UI. Keine Lebensgeschichte." },
        { title: "Review, CI, Merge", body: "Menschen kommentieren, Checks laufen (Tests, Lint). Dann Merge. Branch darf weg." },
      ],
    },
    {
      type: "example",
      title: "Die Befehle in einem Atemzug",
      code:
        "git clone git@github.com:org/projekt.git\ncd projekt\ngit checkout -b feat/hello\n# … Dateien ändern …\ngit add README.md\ngit commit -m \"README: Installationsschritte ergänzen\"\ngit push -u origin HEAD",
      language: "bash",
      caption: "Danach auf github.com den Pull Request öffnen. Nicht direkt auf main pushen, sobald ihr mehr als eine Person seid.",
    },
    { type: "h2", id: "pr-kultur", text: "PRs, die andere gerne lesen" },
    { type: "ul", items: [
      "Eine Absicht pro PR. „Suche + neues Logo + Datenbank“ ist drei PRs.",
      "Selber zuerst den Diff lesen, als wärst du gemein.",
      "CI grün, bevor du Review einforderst – außer du brauchst Hilfe beim Rot.",
      "Kommentare am Code, nicht „sieht gut aus“ unter 800 Zeilen, die niemand sah.",
    ]},
    { type: "h2", id: "issues", text: "Issues, die man abarbeiten kann" },
    {
      type: "example",
      title: "Gutes Issue",
      prompt:
        "Titel: Suche findet „Pull Request“ nicht, wenn jemand „PR“ tippt\nSchritte: Startseite → Suche „PR“ → 0 Treffer\nErwartet: Kapitel GitHub taucht auf\nIst: leer\nUmgebung: Safari, helles Design",
    },
    { type: "h2", id: "aehnlich", text: "GitLab, Bitbucket, Origin" },
    { type: "p", text: "Das Git darunter ist gleich. Merge Request heißt auf GitLab das, was GitHub Pull Request nennt. Origin (Cursor-Forge) hat Stacks und eigene Review-Tools, die Git-Ideen bleiben: Branch, Diff, Checks, Merge. Wenn du GitHub kannst, lernst du die anderen in einem Nachmittag." },
    { type: "h2", id: "desktop-cli", text: "GitHub Desktop gegen CLI gegen Cursor" },
    {
      type: "table",
      headers: ["Weg", "Gut für", "Grenze"],
      rows: [
        ["GitHub Desktop", "Erste Commits, sichtbarer Diff", "Wenig Automation, weniger Power"],
        ["CLI", "Genau das, was Skripte und Profis tun", "Du musst Befehle lernen"],
        ["Cursor / VS Code", "Diff im Editor, KI erklärt Konflikte", "Trotzdem Git verstehen, nicht nur Buttons"],
      ],
    },
    {
      type: "callout",
      kind: "pitfall",
      title: "git add .",
      text: "Nimmt alles, auch die .env mit dem API-Key. Erst git status, dann gezielt add. Secrets, die einmal auf GitHub waren, gelten als verbrannt: Key rotieren.",
    },
    {
      type: "callout",
      kind: "try",
      title: "Dein erstes öffentliches Repo",
      text: "Neues Repo, README mit drei Sätzen wer du bist, ein Commit, online ansehen. Dann einen Branch „typo“, einen Buchstaben fixen, PR auf dich selbst. Das ist der ganze Kreis in klein.",
    },
  ],
};
