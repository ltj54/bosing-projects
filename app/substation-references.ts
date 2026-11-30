const limburgAnnouncement = "https://nl.linkedin.com/posts/amir-jatic-b22a731_trots-op-bosing-team-en-samenwerking-met-activity-7263164083212881920-ip4_";
const rozenburgProject = "https://www.liander.nl/regio/noord-holland/rozenburg-zuid/incheonweg";
const rozenburgComment = "https://nl.linkedin.com/posts/aline-van-keulen-47120512_liander-qirion-energietransitie-activity-7260687432788971520-XcbK";
const oirschotPost = "https://www.facebook.com/permalink.php?story_fbid=850632963734393&id=100063630910390";
const oirschotPhotos = "https://www.facebook.com/photo/?fbid=850632870401069&set=pcb.850632963734393";
const oirschotProject = "https://www.heras.de/geschichten/andere/die-partner-heijmans-und-heras-liefern-die-sicherung-eines-hochspannungsverbindungspunktes/";
const bosingFacebook = "https://www.facebook.com/people/Bosing/100063630910390/";
const capelleProject = "https://www.netbeheernederland.nl/sites/default/files/Net_NL_nummer_27_38.pdf#page=2";

export const substationReferences = {
  en: {
    oirschot: {
      title: "Oirschot 150 kV coupling point",
      summary: "Primary engineering, steel fabrication and on-site installation for a TenneT grid connection point.",
      location: "Oirschot, Netherlands",
      facts: [["Voltage", "150 kV"], ["Commissioning parties", "Dynniq / Heijmans"], ["Grid operator", "TenneT"], ["Project update", "December 2023"]],
      assignment: "TenneT needed a coupling point for underground high-voltage connections in Oirschot. Dynniq and Heijmans commissioned BOSING for the primary engineering and an installation work package.",
      responsibility: "BOSING designed, calculated and detailed the primary equipment and its supporting steelwork, and engineered the earthing and lightning protection.",
      delivered: "BOSING fabricated the steelwork at its own facility in Bosnia and Herzegovina. Its team supplied and installed the steelwork, clamps and conductors. By December 2023, BOSING reported that a preliminary handover had taken place.",
      sources: [["BOSING’s project update", oirschotPost], ["BOSING’s site photographs", oirschotPhotos], ["Project overview from Heras", oirschotProject]],
    },
    limburg: {
      title: "Limburg 150 kV substation upgrade",
      summary: "Primary electrical and structural design for Omexom NL, covering a new transformer bay, a busbar extension and an existing bay upgrade.",
      location: "Limburg, Netherlands",
      facts: [
        ["Voltage", "150 kV"],
        ["Commissioning party", "Omexom NL"],
        ["Contract announced", "November 2024"],
      ],
      assignment: "Omexom NL commissioned BOSING to support the upgrade of a 150 kV substation. The project scope included a new transformer bay, an extension of the main busbar and renovation of an existing transformer bay.",
      responsibility: "BOSING’s primary engineering scope covered high-voltage equipment, structural steelwork, earthing and lightning protection.",
      deliveryTitle: "Preliminary study",
      delivered: "BOSING reported that it had completed a preliminary study before signing the engineering contract.",
      sources: [["BOSING’s contract announcement", limburgAnnouncement]],
    },
    "rozenburg-zuid": {
      title: "Rozenburg-Zuid 150/20 kV substation",
      summary: "BOSING personnel supported the construction phase of a new grid connection point near Schiphol.",
      location: "Haarlemmermeer, Netherlands",
      facts: [
        ["Voltage", "150/20 kV"],
        ["Grid operators", "Liander and TenneT"],
        ["BOSING’s involvement", "Construction-phase support"],
      ],
      assignment: "Liander and TenneT built a new substation near Schiphol to increase grid capacity in Haarlemmermeer. The Liander installation includes six transformer cells for 150/20 kV transformers and a building for 20 kV switchgear.",
      responsibility: "BOSING personnel supported the construction phase. The company’s managing director confirmed their involvement in a public project update.",
      sources: [["Liander’s project overview", rozenburgProject], ["BOSING’s contribution on LinkedIn", rozenburgComment]],
    },
    capelle: {
      title: "Temporary switchgear at Capelle",
      summary: "Delivery and installation of the supporting steelwork, concrete slabs and a pre-equipped switchgear container for Stedin.",
      location: "Capelle aan den IJssel, Netherlands",
      facts: [["Grid operator", "Stedin"], ["Installation", "February 2019"], ["Switchgear lift", "23 tonnes, by Mammoet"]],
      assignment: "Stedin needed temporary switchgear so the main distribution station could continue supplying customers while its existing equipment was replaced.",
      responsibility: "BOSING’s work package covered the supporting steelwork, concrete slabs and a container with switchgear already installed. Mammoet handled the lift.",
      delivered: "BOSING reported supplying and installing the steel structures, slabs and switchgear container. Netbeheer Nederland recorded the 23-tonne lift on 13 February 2019.",
      sources: [["BOSING’s Facebook update of 14 February 2019", bosingFacebook], ["Netbeheer Nederland’s project report", capelleProject]],
    },
  },
  nl: {
    oirschot: {
      title: "150 kV-koppelpunt Oirschot",
      summary: "Primaire engineering, staalproductie en montage op locatie voor een koppelpunt van TenneT.",
      location: "Oirschot, Nederland",
      facts: [["Spanning", "150 kV"], ["Opdrachtgevers", "Dynniq / Heijmans"], ["Netbeheerder", "TenneT"], ["Projectupdate", "December 2023"]],
      assignment: "TenneT had in Oirschot een koppelpunt nodig voor ondergrondse hoogspanningsverbindingen. Dynniq en Heijmans schakelden BOSING in voor de primaire engineering en een montagepakket.",
      responsibility: "BOSING verzorgde het ontwerp, de berekeningen en de uitwerking van de primaire onderdelen en de bijbehorende staalconstructies, evenals de engineering van de aarding en bliksembeveiliging.",
      delivered: "BOSING produceerde de staalconstructies in de eigen fabriek in Bosnië en Herzegovina. Het team leverde en monteerde het staalwerk, de klemmen en de geleiders. In december 2023 meldde BOSING dat de vooroplevering had plaatsgevonden.",
      sources: [["Projectupdate van BOSING", oirschotPost], ["Projectfoto’s van BOSING", oirschotPhotos], ["Projectoverzicht van Heras", oirschotProject]],
    },
    limburg: {
      title: "Uitbreiding 150 kV-station Limburg",
      summary: "Primair elektrotechnisch en constructief ontwerp voor Omexom NL, voor een nieuw transformatorveld, verlenging van de hoofdrail en renovatie van een bestaand veld.",
      location: "Limburg, Nederland",
      facts: [
        ["Spanning", "150 kV"],
        ["Opdrachtgever", "Omexom NL"],
        ["Contract aangekondigd", "November 2024"],
      ],
      assignment: "Omexom NL schakelde BOSING in voor de uitbreiding van een 150 kV-station. Het project omvatte een nieuw transformatorveld, verlenging van de hoofdrail en renovatie van een bestaand transformatorveld.",
      responsibility: "Het werkpakket van BOSING omvatte de primaire engineering van hoogspanningscomponenten, staalconstructies, aarding en bliksembeveiliging.",
      deliveryTitle: "Verkennend onderzoek",
      delivered: "BOSING meldde dat het verkennend onderzoek was afgerond vóór ondertekening van het engineeringcontract.",
      sources: [["Contractaankondiging van BOSING", limburgAnnouncement]],
    },
    "rozenburg-zuid": {
      title: "150/20 kV-station Rozenburg-Zuid",
      summary: "Medewerkers van BOSING droegen tijdens de uitvoering bij aan een nieuw elektriciteitsstation bij Schiphol.",
      location: "Haarlemmermeer, Nederland",
      facts: [
        ["Spanning", "150/20 kV"],
        ["Netbeheerders", "Liander en TenneT"],
        ["Bijdrage BOSING", "Ondersteuning tijdens de uitvoering"],
      ],
      assignment: "Liander en TenneT bouwden bij Schiphol een nieuw station om de netcapaciteit in Haarlemmermeer te vergroten. Het Liander-station omvat zes transformatorcellen voor 150/20 kV-transformatoren en een gebouw voor 20 kV-schakelinstallaties.",
      responsibility: "Medewerkers van BOSING droegen bij tijdens de uitvoering. De directeur van BOSING bevestigde hun betrokkenheid in een openbare projectupdate.",
      sources: [["Projectoverzicht van Liander", rozenburgProject], ["Bijdrage van BOSING op LinkedIn", rozenburgComment]],
    },
    capelle: {
      title: "Tijdelijke schakelinstallatie in Capelle",
      summary: "Levering en montage van de draagconstructie, betonplaten en een container met vooraf geïnstalleerde schakelinstallatie voor Stedin.",
      location: "Capelle aan den IJssel, Nederland",
      facts: [["Netbeheerder", "Stedin"], ["Montage", "Februari 2019"], ["Hijsoperatie", "23 ton, door Mammoet"]],
      assignment: "Stedin had een tijdelijke schakelinstallatie nodig om de stroomvoorziening vanuit het hoofdverdeelstation in stand te houden tijdens de vervanging van de bestaande installatie.",
      responsibility: "Het werkpakket van BOSING omvatte de stalen draagconstructie, betonplaten en een container met een vooraf geïnstalleerde schakelinstallatie. Mammoet verzorgde het hijswerk.",
      delivered: "BOSING meldde de draagconstructie, platen en container te hebben geleverd en gemonteerd. Netbeheer Nederland beschrijft de hijsoperatie van 23 ton op 13 februari 2019.",
      sources: [["Facebook-update van BOSING van 14 februari 2019", bosingFacebook], ["Projectverslag van Netbeheer Nederland", capelleProject]],
    },
  },
} as const;
