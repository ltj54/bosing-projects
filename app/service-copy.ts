export const serviceIds = ["engineering", "manufacturing", "installation", "project-management"] as const;

export const serviceCopy = {
  en: {
    title: "Services",
    intro: "BOSING works with grid operators, EPC contractors and industrial clients on defined work packages and combined scopes, from design to site installation.",
    back: "Back to overview",
    navigation: "Service areas",
    contact: "Discuss your scope with BOSING",
    areas: {
      engineering: {
        title: "Engineering & consultancy",
        summary: "Primary electrical design, structural engineering and BIM coordination for substations and industrial infrastructure.",
        details: [
          "Concept studies, engineering calculations and detailed drawings across electrical, mechanical and structural disciplines.",
          "3D and BIM coordination of interfaces between electrical equipment, steelwork and civil works.",
          "Systems engineering to track requirements and verify the design, with documentation through to as-built drawings as agreed.",
        ],
        project: "krimpen/",
        projectLabel: "Primary electrical design at Krimpen",
      },
      manufacturing: {
        title: "Steel fabrication & supply",
        summary: "In-house steel fabrication and supply of supports for electrical equipment and cable systems.",
        details: [
          "Fabrication in BOSING’s workshop of more than 800 m², with cutting, drilling, milling and welding facilities.",
          "Custom steel structures and equipment supports, with fabrication based on workshop drawings and material lists.",
          "Coordination of factory acceptance inspections where included in the scope.",
        ],
        project: "middenmeer/",
        projectLabel: "Factory inspection coordination at Middenmeer",
      },
      installation: {
        title: "On-site installation",
        summary: "Assembly of steel structures and equipment supports, coordinated with site teams and other contractors.",
        details: [
          "Site assembly of structural steel and equipment supports within the agreed work package.",
          "Planning of installation activities and coordination with the client and the other contractors involved.",
          "Site execution can be combined with engineering and fabrication when the project calls for it.",
        ],
        project: "vlaardingen/",
        projectLabel: "Engineering and construction in Vlaardingen",
      },
      "project-management": {
        title: "Project & cost management",
        summary: "Tender support, scheduling, budget monitoring and review of subcontractor invoices.",
        details: [
          "Cost estimates, tender preparation and review of contractor offers.",
          "Schedule and budget monitoring during execution, with progress tracked against the agreed scope.",
          "Technical review of subcontractor invoices and construction supervision on behalf of the client, where contracted.",
        ],
        project: "archive/#synres-almoco",
        projectLabel: "Tendering and supervision at Synres-Almoco",
      },
    },
  },
  nl: {
    title: "Diensten",
    intro: "BOSING voert voor netbeheerders, EPC-aannemers en industriële opdrachtgevers afzonderlijke werkpakketten en gecombineerde opdrachten uit, van ontwerp tot montage op locatie.",
    back: "Terug naar het overzicht",
    navigation: "Dienstgebieden",
    contact: "Bespreek uw projectscope met BOSING",
    areas: {
      engineering: {
        title: "Engineering en advies",
        summary: "Primair elektrisch ontwerp, constructieve engineering en BIM-coördinatie voor stations en industriële infrastructuur.",
        details: [
          "Conceptstudies, berekeningen en detailtekeningen op elektrotechnisch, werktuigbouwkundig en constructief gebied.",
          "3D- en BIM-coördinatie van raakvlakken tussen elektrische apparatuur, staalconstructies en civiele werken.",
          "Systems engineering voor het vastleggen van eisen en het toetsen van het ontwerp, met documentatie tot en met revisietekeningen volgens afspraak.",
        ],
        project: "krimpen/",
        projectLabel: "Primair elektrisch ontwerp in Krimpen",
      },
      manufacturing: {
        title: "Productie en levering",
        summary: "Staalproductie in eigen werkplaats en levering van ondersteuningen voor elektrische apparatuur en kabelsystemen.",
        details: [
          "Productie in de BOSING-werkplaats van ruim 800 m², met faciliteiten voor snijden, boren, frezen en lassen.",
          "Staalconstructies en apparatuursteunen op maat, geproduceerd op basis van werkplaatstekeningen en materiaallijsten.",
          "Coördinatie van fabrieksacceptatie-inspecties als die deel uitmaken van de opdracht.",
        ],
        project: "middenmeer/",
        projectLabel: "Coördinatie van fabrieksinspecties in Middenmeer",
      },
      installation: {
        title: "Montage op locatie",
        summary: "Montage van staalconstructies en apparatuursteunen, in afstemming met de teams en aannemers op locatie.",
        details: [
          "Montage van staalconstructies en apparatuursteunen binnen het afgesproken werkpakket.",
          "Planning van montagewerkzaamheden en afstemming met de opdrachtgever en de betrokken aannemers.",
          "Uitvoering op locatie kan worden gecombineerd met engineering en productie als het project daarom vraagt.",
        ],
        project: "vlaardingen/",
        projectLabel: "Engineering en uitvoering in Vlaardingen",
      },
      "project-management": {
        title: "Project- en kostenbeheersing",
        summary: "Aanbestedingsbegeleiding, planning, budgetbewaking en controle van facturen van onderaannemers.",
        details: [
          "Kostenramingen, voorbereiding van aanbestedingen en beoordeling van offertes.",
          "Bewaking van planning en budget tijdens de uitvoering, met voortgangscontrole op basis van de afgesproken scope.",
          "Technische controle van facturen van onderaannemers en bouwtoezicht namens de opdrachtgever, indien overeengekomen.",
        ],
        project: "archive/#synres-almoco",
        projectLabel: "Aanbesteding en bouwtoezicht bij Synres-Almoco",
      },
    },
  },
} as const;
