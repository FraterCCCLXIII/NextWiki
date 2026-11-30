/* Map of the Human Genome.
 *
 * Reference data, not staged: chromosome lengths and centromere intervals are GRCh38
 * (Genome Reference Consortium), gene coordinates are GRCh38 from NCBI/OMIM, and the
 * mitochondrial features are rCRS (NC_012920). What is editorial is the *selection* of
 * loci — a dozen places with a population story attached, not a gene catalogue.
 *
 * Three views: the karyotype drawn at one shared scale, a full-length track for the
 * selected chromosome, and the mitochondrial ring.
 */
(function () {
  "use strict";

  /* GRCh38 (GRC) chromosome lengths and centromere spans, in bp.
     The Y centromere is an approximation: the GRC table gives it as a modelled region. */
  var CHROMS = [
    { id: "1", len: 248956422, cen: [122026460, 125184587] },
    { id: "2", len: 242193529, cen: [92188146, 94090557] },
    { id: "3", len: 198295559, cen: [90772459, 93655574] },
    { id: "4", len: 190214555, cen: [49708101, 51743951] },
    { id: "5", len: 181538259, cen: [46485901, 50059807] },
    { id: "6", len: 170805979, cen: [58553889, 59829934] },
    { id: "7", len: 159345973, cen: [58169654, 60828234] },
    { id: "8", len: 145138636, cen: [44033745, 45877265] },
    { id: "9", len: 138394717, cen: [43236168, 45518558] },
    { id: "10", len: 133797422, cen: [39686683, 41593521] },
    { id: "11", len: 135086622, cen: [51078349, 54425074] },
    { id: "12", len: 133275309, cen: [34769408, 37185252] },
    { id: "13", len: 114364328, cen: [16000001, 18051248] },
    { id: "14", len: 107043718, cen: [16000001, 18173523] },
    { id: "15", len: 101991189, cen: [17000001, 19725254] },
    { id: "16", len: 90338345, cen: [36311159, 38280682] },
    { id: "17", len: 83257441, cen: [22813680, 26885980] },
    { id: "18", len: 80373285, cen: [15460900, 20861206] },
    { id: "19", len: 58617616, cen: [24498981, 27190874] },
    { id: "20", len: 64444167, cen: [26436233, 30038348] },
    { id: "21", len: 46709983, cen: [10864561, 12915808] },
    { id: "22", len: 50818468, cen: [12954789, 15054318] },
    { id: "X", len: 156040895, cen: [58605580, 62412542] },
    { id: "Y", len: 57227415, cen: [10395000, 10600000] },
  ];

  var CATS = {
    adaptation: { label: "Adaptation", colour: "#d8a06a" },
    metabolism: { label: "Metabolism", colour: "#8fbf9f" },
    pigmentation: { label: "Pigmentation", colour: "#b79bd8" },
    immunity: { label: "Immunity & blood", colour: "#7fa9d8" },
    sex: { label: "Sex determination", colour: "#d88f9a" },
  };

  /* GRCh38 coordinates. `start`/`end` are gene bodies unless the entry is a single site. */
  var LOCI = [
    {
      chr: "1",
      start: 103700000,
      end: 104000000,
      gene: "AMY1 cluster",
      band: "1p21.1",
      cat: "metabolism",
      title: "Salivary amylase copy number",
      note:
        "The salivary amylase genes sit in a tandem array whose copy number varies from about 2 to 17 between people, and averages higher in populations with a long history of starch-rich diets. More copies means more amylase in saliva.",
    },
    {
      chr: "2",
      start: 46297407,
      end: 46386697,
      gene: "EPAS1",
      band: "2p21",
      cat: "adaptation",
      title: "High-altitude tolerance",
      note:
        "The Tibetan variant of EPAS1 lowers the haemoglobin increase that most people show at altitude, avoiding pathological thickening of the blood. The haplotype is introgressed from Denisovans — the clearest case of archaic DNA doing visible work in living people.",
    },
    {
      chr: "2",
      start: 135787850,
      end: 135837184,
      gene: "LCT / MCM6",
      band: "2q21.3",
      cat: "metabolism",
      title: "Lactase persistence",
      note:
        "An enhancer inside MCM6 keeps lactase switched on after weaning. The −13910C>T allele is common in northern Europe; East African pastoralists have different alleles in the same enhancer. Convergent evolution, four or five times over, wherever dairying took hold.",
      variant: "-13910C>T at 2:135,851,076 (rs4988235)",
    },
    {
      chr: "6",
      start: 29700000,
      end: 33100000,
      gene: "HLA region",
      band: "6p21.3",
      cat: "immunity",
      title: "The most variable region in the genome",
      note:
        "The MHC holds the HLA genes that present antigens to T cells. It carries more common variation than anywhere else in the genome, and its allele frequencies differ sharply between populations — which is why tissue matching is harder across ancestry groups.",
    },
    {
      chr: "9",
      start: 133255000,
      end: 133275000,
      gene: "ABO",
      band: "9q34.2",
      cat: "immunity",
      title: "Blood group",
      note:
        "A single gene with a few loss-of-function variants produces the A, B, AB and O groups. A and B are old polymorphisms kept at intermediate frequency for reasons that are still argued about, most likely infectious disease.",
    },
    {
      chr: "11",
      start: 5225464,
      end: 5227071,
      gene: "HBB",
      band: "11p15.4",
      cat: "immunity",
      title: "Sickle cell and malaria",
      note:
        "The sickle allele protects heterozygotes against falciparum malaria and is common only where that malaria has been endemic — sub-Saharan Africa, the Mediterranean, parts of India. The same pattern appears independently at other globin loci.",
    },
    {
      chr: "15",
      start: 28120434,
      end: 28120550,
      gene: "HERC2 / OCA2",
      band: "15q13.1",
      cat: "pigmentation",
      title: "Blue eyes",
      note:
        "rs12913832 sits in an enhancer that controls OCA2 expression in the iris. One allele, one regulatory change, one of the largest single-gene effects on appearance in the genome — and a reminder that most visible differences are regulatory, not protein-altering.",
      variant: "rs12913832 at 15:28,120,434",
    },
    {
      chr: "15",
      start: 48120990,
      end: 48142672,
      gene: "SLC24A5",
      band: "15q21.1",
      cat: "pigmentation",
      title: "Skin lightness in Europeans",
      note:
        "The derived Ala111Thr allele accounts for roughly a third of the skin-colour difference between Europeans and West Africans, and is close to fixation in Europe while nearly absent in East Asia — where lighter skin arose through other genes entirely.",
    },
    {
      chr: "16",
      start: 48164819,
      end: 48247539,
      gene: "ABCC11",
      band: "16q12.1",
      cat: "metabolism",
      title: "Earwax type",
      note:
        "One SNP decides wet or dry earwax, and with it body odour: the dry allele disables an apocrine transporter. Near fixation in East Asia, rare in Europe and Africa. A single base with a trait, a continent-scale frequency cline, and no known disease consequence.",
    },
    {
      chr: "16",
      start: 89918862,
      end: 89920972,
      gene: "MC1R",
      band: "16q24.3",
      cat: "pigmentation",
      title: "Red hair and sun sensitivity",
      note:
        "Loss-of-function variants in this receptor shift pigment from eumelanin to pheomelanin: red hair, fair skin, freckles, and a higher risk of UV damage. Several independent variants reach high frequency in northern Europe and are nearly absent elsewhere.",
    },
    {
      chr: "Y",
      start: 2786855,
      end: 2787682,
      gene: "SRY",
      band: "Yp11.2",
      cat: "sex",
      title: "The sex-determining switch",
      note:
        "A single exon that triggers testis development. Everything else about the Y — the palindromes, the ampliconic repeats, the haplogroups the lineage page draws — is largely along for the ride, which is why Y lineages drift so much faster than the rest of the genome.",
    },
  ];

  /* rCRS (NC_012920) features, 1-based inclusive. */
  var MT = {
    len: 16569,
    control: { start: 16024, end: 576 },
    genes: [
      { name: "12S rRNA", start: 648, end: 1601, kind: "rRNA" },
      { name: "16S rRNA", start: 1671, end: 3229, kind: "rRNA" },
      { name: "ND1", start: 3307, end: 4262, kind: "coding" },
      { name: "ND2", start: 4470, end: 5511, kind: "coding" },
      { name: "COX1", start: 5904, end: 7445, kind: "coding" },
      { name: "COX2", start: 7586, end: 8269, kind: "coding" },
      { name: "ATP8", start: 8366, end: 8572, kind: "coding" },
      { name: "ATP6", start: 8527, end: 9207, kind: "coding" },
      { name: "COX3", start: 9207, end: 9990, kind: "coding" },
      { name: "ND3", start: 10059, end: 10404, kind: "coding" },
      { name: "ND4L", start: 10470, end: 10766, kind: "coding" },
      { name: "ND4", start: 10760, end: 12137, kind: "coding" },
      { name: "ND5", start: 12337, end: 14148, kind: "coding" },
      { name: "ND6", start: 14149, end: 14673, kind: "coding" },
      { name: "CYB", start: 14747, end: 15887, kind: "coding" },
    ],
    /* positions that separate L3 from the M and N branches on the lineage page */
    sites: [8701, 10398, 10400, 10873, 12705, 16223],
  };

  var state = { chrom: "1", locus: null, mtGene: null };
  var els = {};

  /* ------------------------------------------------------------------ *
   * helpers
   * ------------------------------------------------------------------ */

  function svgEl(name, attrs) {
    var el = document.createElementNS("http://www.w3.org/2000/svg", name);
    Object.keys(attrs || {}).forEach(function (k) {
      el.setAttribute(k, attrs[k]);
    });
    return el;
  }

  function clear(el) {
    while (el.firstChild) el.removeChild(el.firstChild);
  }

  function chromById(id) {
    for (var i = 0; i < CHROMS.length; i++) if (CHROMS[i].id === id) return CHROMS[i];
    return CHROMS[0];
  }

  function fmtBp(n) {
    return Math.round(n).toLocaleString("en-US");
  }

  function fmtMb(n) {
    return (n / 1e6).toFixed(2) + " Mb";
  }

  function mid(locus) {
    return (locus.start + locus.end) / 2;
  }

  function niceStep(len) {
    var target = 8;
    var raw = len / target / 1e6;
    var steps = [1, 2, 5, 10, 20, 25, 50, 100];
    for (var i = 0; i < steps.length; i++) if (steps[i] >= raw) return steps[i] * 1e6;
    return 100e6;
  }

  function arc(cx, cy, r0, r1, a0, a1) {
    var large = a1 - a0 > Math.PI ? 1 : 0;
    var p = function (r, a) {
      return [cx + r * Math.cos(a), cy + r * Math.sin(a)];
    };
    var A = p(r1, a0);
    var B = p(r1, a1);
    var C = p(r0, a1);
    var D = p(r0, a0);
    return (
      "M" + A[0] + " " + A[1] +
      "A" + r1 + " " + r1 + " 0 " + large + " 1 " + B[0] + " " + B[1] +
      "L" + C[0] + " " + C[1] +
      "A" + r0 + " " + r0 + " 0 " + large + " 0 " + D[0] + " " + D[1] + "Z"
    );
  }

  /* ------------------------------------------------------------------ *
   * karyotype
   * ------------------------------------------------------------------ */

  function renderKaryo() {
    var svg = els.karyo;
    clear(svg);
    var total = CHROMS.reduce(function (s, c) {
      return s + c.len;
    }, 0);
    var gap = 5;
    var usable = 1000 - gap * (CHROMS.length - 1);
    var k = usable / total;
    var x = 0;
    var top = 22;
    var height = 104;

    CHROMS.forEach(function (c) {
      var w = c.len * k;
      var g = svgEl("g", {
        class: "chrom" + (state.chrom === c.id ? " on" : ""),
        "data-chrom": c.id,
      });

      var cenStart = x + c.cen[0] * k;
      var cenEnd = x + c.cen[1] * k;
      var gapPx = Math.max(1.2, cenEnd - cenStart);

      var pArm = svgEl("rect", {
        class: "arm",
        x: x,
        y: top,
        width: Math.max(0.6, cenStart - x),
        height: height,
        rx: 1.2,
      });
      var qArm = svgEl("rect", {
        class: "arm",
        x: cenStart + gapPx,
        y: top,
        width: Math.max(0.6, x + w - (cenStart + gapPx)),
        height: height,
        rx: 1.2,
      });
      var cent = svgEl("rect", {
        class: "cent",
        x: cenStart,
        y: top + 2,
        width: gapPx,
        height: height - 4,
      });
      g.appendChild(pArm);
      g.appendChild(qArm);
      g.appendChild(cent);

      var label = svgEl("text", { class: "clab", x: x + w / 2, y: top + height + 16 });
      label.textContent = c.id;
      g.appendChild(label);

      var loci = LOCI.filter(function (l) {
        return l.chr === c.id;
      });
      loci.forEach(function (l) {
        var lx = x + mid(l) * k;
        var tick = svgEl("line", {
          class: "tick",
          x1: lx,
          y1: top - 12,
          x2: lx,
          y2: top - 2,
          stroke: CATS[l.cat].colour,
        });
        g.appendChild(tick);
        var dot = svgEl("circle", {
          cx: lx,
          cy: top - 14,
          r: 1.8,
          fill: CATS[l.cat].colour,
        });
        g.appendChild(dot);
        tick.style.cursor = "pointer";
        dot.style.cursor = "pointer";
        tick.addEventListener("pointerenter", function (e) {
          showTip(e, l.gene, l.band + " · " + CATS[l.cat].label);
        });
        tick.addEventListener("pointerleave", hideTip);
        tick.addEventListener("click", function (e) {
          e.stopPropagation();
          selectLocus(l, c.id);
        });
        dot.addEventListener("click", function (e) {
          e.stopPropagation();
          selectLocus(l, c.id);
        });
      });

      g.addEventListener("click", function () {
        selectChrom(c.id);
      });
      g.addEventListener("pointerenter", function () {
        pArm.classList.add("hot");
        qArm.classList.add("hot");
      });
      g.addEventListener("pointerleave", function () {
        pArm.classList.remove("hot");
        qArm.classList.remove("hot");
      });

      svg.appendChild(g);
      x += w + gap;
    });

    var axis = svgEl("text", { x: 0, y: 12, fill: "#5f6671", "font-size": "7.5", "letter-spacing": ".06em" });
    axis.textContent = "ONE SHARED SCALE · " + (total / 1e9).toFixed(2) + " GB";
    svg.appendChild(axis);
  }

  /* ------------------------------------------------------------------ *
   * chromosome track
   * ------------------------------------------------------------------ */

  function renderTrack() {
    var svg = els.track;
    clear(svg);
    var c = chromById(state.chrom);
    var pad = 10;
    var W = 1000 - pad * 2;
    var k = W / c.len;
    var bodyY = 34;
    var bodyH = 22;

    els.trackCap.firstChild.nodeValue = "Chromosome " + c.id + " ";

    svg.appendChild(
      svgEl("rect", {
        class: "body",
        x: pad,
        y: bodyY,
        width: W,
        height: bodyH,
        rx: 2,
      }),
    );

    var cenStart = pad + c.cen[0] * k;
    var cenEnd = pad + c.cen[1] * k;
    svg.appendChild(
      svgEl("rect", {
        class: "cent",
        x: cenStart,
        y: bodyY,
        width: Math.max(1, cenEnd - cenStart),
        height: bodyH,
      }),
    );

    var step = niceStep(c.len);
    for (var bp = step; bp < c.len; bp += step) {
      var gx = pad + bp * k;
      svg.appendChild(
        svgEl("line", { class: "grid", x1: gx, y1: bodyY - 4, x2: gx, y2: bodyY + bodyH + 4 }),
      );
      var gl = svgEl("text", { class: "glab", x: gx, y: bodyY + bodyH + 14 });
      gl.textContent = Math.round(bp / 1e6);
      svg.appendChild(gl);
    }

    var label = svgEl("text", { x: pad + W, y: bodyY - 8, fill: "#6f7580", "font-size": "7.5", "text-anchor": "end" });
    label.textContent = "Mb from p-ter";
    svg.appendChild(label);

    var loci = LOCI.filter(function (l) {
      return l.chr === c.id;
    }).sort(function (a, b) {
      return mid(a) - mid(b);
    });

    loci.forEach(function (l, i) {
      var lx = pad + mid(l) * k;
      var above = i % 2 === 0;
      var g = svgEl("g", { class: "locus" });
      var line = svgEl("line", {
        x1: lx,
        y1: above ? bodyY - 16 : bodyY + bodyH,
        x2: lx,
        y2: bodyY + bodyH,
        stroke: CATS[l.cat].colour,
        "stroke-width": 1,
      });
      if (!above) {
        line.setAttribute("y1", bodyY + bodyH);
        line.setAttribute("y2", bodyY + bodyH + 14);
      }
      var dot = svgEl("circle", {
        cx: lx,
        cy: bodyY + bodyH / 2,
        r: 2.6,
        fill: CATS[l.cat].colour,
      });
      var t = svgEl("text", {
        x: lx,
        y: above ? bodyY - 20 : bodyY + bodyH + 26,
        fill: CATS[l.cat].colour,
        "text-anchor": "middle",
      });
      t.textContent = l.gene;
      var b = svgEl("text", {
        class: "band",
        x: lx,
        y: above ? bodyY - 27 : bodyY + bodyH + 33,
        "text-anchor": "middle",
      });
      b.textContent = l.band;

      g.appendChild(line);
      g.appendChild(dot);
      g.appendChild(t);
      g.appendChild(b);
      g.addEventListener("pointerenter", function (e) {
        showTip(e, l.title, l.gene + " · " + l.band);
      });
      g.addEventListener("pointerleave", hideTip);
      g.addEventListener("click", function () {
        selectLocus(l, c.id);
      });
      svg.appendChild(g);
    });

    if (!loci.length) {
      var none = svgEl("text", { x: 500, y: bodyY + bodyH + 26, fill: "#6f7580", "font-size": "8", "text-anchor": "middle" });
      none.textContent = "no landmark loci marked on this chromosome — the selection is intentionally tiny";
      svg.appendChild(none);
    }
  }

  /* ------------------------------------------------------------------ *
   * mitochondrial ring
   * ------------------------------------------------------------------ */

  function renderMt() {
    var svg = els.mt;
    clear(svg);
    var cx = 120;
    var cy = 120;
    var ro = 96;
    var ri = 70;
    var tau = Math.PI * 2;
    var angle = function (bp) {
      return -Math.PI / 2 + (bp / MT.len) * tau;
    };

    svg.appendChild(
      svgEl("circle", { cx: cx, cy: cy, r: (ro + ri) / 2, fill: "none", stroke: "#1c2026", "stroke-width": ro - ri }),
    );

    var ctrlA0 = angle(MT.control.start);
    var ctrlA1 = angle(MT.control.end) + tau;
    svg.appendChild(
      svgEl("path", {
        d: arc(cx, cy, ri, ro, ctrlA0, ctrlA1),
        fill: "#d8a06a",
        opacity: "0.55",
      }),
    );

    MT.genes.forEach(function (g) {
      var a0 = angle(g.start);
      var a1 = angle(g.end);
      if (a1 <= a0) a1 += tau;
      var path = svgEl("path", {
        d: arc(cx, cy, ri, ro, a0, a1),
        fill: g.kind === "rRNA" ? "#8fbf9f" : "#5f7d9b",
      });
      path.addEventListener("click", function () {
        selectMtGene(g);
      });
      path.addEventListener("pointerenter", function (e) {
        showTip(e, g.name, fmtBp(g.start) + "–" + fmtBp(g.end) + " · " + g.kind);
      });
      path.addEventListener("pointerleave", hideTip);
      svg.appendChild(path);

      var am = (a0 + a1) / 2;
      var lr = (ro + ri) / 2;
      var t = svgEl("text", {
        x: cx + lr * Math.cos(am),
        y: cy + lr * Math.sin(am) + 2,
      });
      t.textContent = g.name;
      svg.appendChild(t);
    });

    MT.sites.forEach(function (bp) {
      var a = angle(bp);
      svg.appendChild(
        svgEl("line", {
          x1: cx + (ro + 2) * Math.cos(a),
          y1: cy + (ro + 2) * Math.sin(a),
          x2: cx + (ro + 8) * Math.cos(a),
          y2: cy + (ro + 8) * Math.sin(a),
          stroke: "#d8a06a",
          "stroke-width": 1,
        }),
      );
    });

    var big = svgEl("text", { x: cx, y: cy - 2, fill: "#e7eaef", "font-size": "17", "font-weight": "600" });
    big.textContent = "16,569";
    svg.appendChild(big);
    var small = svgEl("text", { x: cx, y: cy + 11, fill: "#8b909b", "font-size": "7.5" });
    small.textContent = "bp · 37 genes";
    svg.appendChild(small);
    var note = svgEl("text", { class: "mtnote", x: 6, y: 232 });
    note.textContent = "control region in amber · ticks = L3→M/N positions";
    svg.appendChild(note);

    els.mtcopy.innerHTML =
      "<p><b>16,569 bp, 37 genes, inherited only from your mother.</b> The control region " +
      "(16,024–576) has no coding sequence and varies most; HVS-I (16,024–16,365) is what " +
      "forensic and population studies usually sequence.</p>" +
      "<p>The six ticks mark positions that help separate L3 from the M and N branches in the " +
      "lineage view — the split that carries everyone outside Africa. Haplogroup assignment uses " +
      "the whole molecule, not just these.</p>" +
      "<p>It is also the smallest map on this page: <b>0.0005%</b> of the nuclear genome, and " +
      "the only part with no recombination — which is exactly why it can be drawn as a single " +
      "maternal line.</p>";
  }

  /* ------------------------------------------------------------------ *
   * selection
   * ------------------------------------------------------------------ */

  function selectChrom(id) {
    state.chrom = id;
    state.locus = null;
    state.mtGene = null;
    renderAll();
  }

  function selectLocus(locus, chromId) {
    state.chrom = chromId || locus.chr;
    state.locus = locus.gene;
    state.mtGene = null;
    renderAll();
  }

  function selectMtGene(gene) {
    state.mtGene = gene.name;
    renderAll();
  }

  function renderAll() {
    renderKaryo();
    renderTrack();
    renderMt();
    renderPanel();
  }

  function renderPanel() {
    var c = chromById(state.chrom);
    var locus = state.locus
      ? LOCI.filter(function (l) {
          return l.gene === state.locus;
        })[0]
      : null;
    var mtGene = state.mtGene
      ? MT.genes.filter(function (g) {
          return g.name === state.mtGene;
        })[0]
      : null;

    var meta = els.selMeta;
    clear(meta);
    clear(els.selTags);
    clear(els.selList);

    function row(k, v) {
      var dt = document.createElement("dt");
      dt.textContent = k;
      var dd = document.createElement("dd");
      dd.textContent = v;
      meta.appendChild(dt);
      meta.appendChild(dd);
    }

    if (mtGene) {
      els.selKicker.textContent = "Mitochondrial gene";
      els.selName.textContent = mtGene.name;
      els.selBig.textContent = fmtBp(mtGene.end - mtGene.start + 1) + " bp";
      els.selExact.textContent = "rCRS " + fmtBp(mtGene.start) + "–" + fmtBp(mtGene.end);
      row("Genome", "mtDNA · 16,569 bp");
      row("Product", mtGene.kind === "rRNA" ? "ribosomal RNA" : "protein subunit");
      row("Strand", "heavy strand (rCRS annotation)");
      els.selNote.textContent =
        mtGene.kind === "rRNA"
          ? "One of the two mitochondrial ribosomal RNAs. The rest of the mitochondrial ribosome is nuclear-encoded — the organelle is a joint venture."
          : "One of the thirteen protein subunits the mitochondrion encodes itself, all of them components of oxidative phosphorylation. The other ~1,100 mitochondrial proteins come from the nucleus.";
      els.selList.appendChild(mtList());
      return;
    }

    if (locus) {
      els.selKicker.textContent = CATS[locus.cat].label + " · chr" + locus.chr;
      els.selName.textContent = locus.title;
      els.selBig.textContent = locus.gene;
      els.selExact.textContent =
        "chr" + locus.chr + ":" + fmtBp(locus.start) + "–" + fmtBp(locus.end) + " · " + locus.band;
      row("Gene", locus.gene);
      row("Band", locus.band);
      row("Span", fmtBp(locus.end - locus.start + 1) + " bp");
      if (locus.variant) row("Variant", locus.variant);
      els.selNote.textContent = locus.note;

      var tag = document.createElement("span");
      tag.className = "tag";
      var dot = document.createElement("i");
      dot.style.background = CATS[locus.cat].colour;
      tag.appendChild(dot);
      tag.appendChild(document.createTextNode(CATS[locus.cat].label));
      els.selTags.appendChild(tag);

      els.selList.appendChild(lociList(c));
      return;
    }

    els.selKicker.textContent = "Chromosome";
    els.selName.textContent = "Chromosome " + c.id;
    els.selBig.textContent = fmtMb(c.len);
    els.selExact.textContent = fmtBp(c.len) + " bp";
    row("p arm", fmtMb(c.cen[0]));
    row("Centromere", fmtMb(c.cen[0]) + " – " + fmtMb(c.cen[1]));
    row("q arm", fmtMb(c.len - c.cen[1]));
    row("Landmark loci", String(LOCI.filter(function (l) { return l.chr === c.id; }).length));
    els.selNote.textContent =
      "Drawn at the same scale as every other chromosome here, so the widths are directly comparable. " +
      "Click a landmark to read what it does.";

    els.selList.appendChild(lociList(c));
  }

  function lociList(c) {
    var box = document.createElement("div");
    var h = document.createElement("h3");
    h.textContent = "Landmarks on chromosome " + c.id;
    box.appendChild(h);
    var loci = LOCI.filter(function (l) {
      return l.chr === c.id;
    });
    if (!loci.length) {
      var p = document.createElement("p");
      p.className = "note";
      p.style.margin = "0";
      p.textContent =
        "None marked. The map shows about a dozen loci chosen for their stories, not a catalogue — most of the genome has no entry here.";
      box.appendChild(p);
      return box;
    }
    loci.forEach(function (l) {
      var b = document.createElement("button");
      b.type = "button";
      if (state.locus === l.gene) b.className = "on";
      var n = document.createElement("span");
      n.textContent = l.gene;
      var v = document.createElement("span");
      v.textContent = l.band;
      b.appendChild(n);
      b.appendChild(v);
      b.addEventListener("click", function () {
        selectLocus(l, c.id);
      });
      box.appendChild(b);
    });
    return box;
  }

  function mtList() {
    var box = document.createElement("div");
    var h = document.createElement("h3");
    h.textContent = "Mitochondrial genes";
    box.appendChild(h);
    MT.genes.forEach(function (g) {
      var b = document.createElement("button");
      b.type = "button";
      if (state.mtGene === g.name) b.className = "on";
      var n = document.createElement("span");
      n.textContent = g.name;
      var v = document.createElement("span");
      v.textContent = fmtBp(g.start) + "–" + fmtBp(g.end);
      b.appendChild(n);
      b.appendChild(v);
      b.addEventListener("click", function () {
        selectMtGene(g);
      });
      box.appendChild(b);
    });
    var p = document.createElement("p");
    p.className = "note";
    p.style.margin = "8px 0 0";
    p.textContent = "22 tRNAs are not drawn, to keep the ring readable.";
    box.appendChild(p);
    return box;
  }

  /* ------------------------------------------------------------------ *
   * tooltip
   * ------------------------------------------------------------------ */

  function showTip(e, title, sub) {
    var tip = els.tooltip;
    clear(tip);
    var b = document.createElement("b");
    b.textContent = title;
    var s = document.createElement("span");
    s.textContent = sub;
    tip.appendChild(b);
    tip.appendChild(s);
    tip.classList.add("show");
    moveTip(e);
  }

  function moveTip(e) {
    els.tooltip.style.left = e.clientX + "px";
    els.tooltip.style.top = e.clientY + "px";
  }

  function hideTip() {
    els.tooltip.classList.remove("show");
  }

  /* ------------------------------------------------------------------ *
   * init
   * ------------------------------------------------------------------ */

  function init() {
    els = {
      karyo: document.getElementById("karyo"),
      track: document.getElementById("track"),
      trackCap: document.getElementById("trackCap"),
      mt: document.getElementById("mt"),
      mtcopy: document.getElementById("mtcopy"),
      tooltip: document.getElementById("tooltip"),
      selKicker: document.getElementById("selKicker"),
      selName: document.getElementById("selName"),
      selBig: document.getElementById("selBig"),
      selExact: document.getElementById("selExact"),
      selMeta: document.getElementById("selMeta"),
      selNote: document.getElementById("selNote"),
      selTags: document.getElementById("selTags"),
      selList: document.getElementById("selList"),
      refSize: document.getElementById("refSize"),
    };

    var total = CHROMS.reduce(function (s, c) {
      return s + c.len;
    }, 0);
    els.refSize.textContent = (total / 1e9).toFixed(2) + " Gb";

    renderAll();
    window.addEventListener("resize", hideTip);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
