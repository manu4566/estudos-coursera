// Links between the 2D atlas (UBERON ids) and the 3D model (structure ids).
//
// Each link says which 3D structures show the same thing as a 2D structure,
// so the panel can offer "Ver em 3D" / "Ver no 2D", and so 3D structures
// without text of their own can reuse the text written for the 2D atlas.
//
// A target is one of:
//   "key"         every side of that structure ("kidney" = left and right)
//   "key.left"    one side only ("cavity_of_atrium.left")
//   /regex/       every structure whose key matches
//   { system }    every structure of a system
//
// Specific links (valves, atrium) come BEFORE the general one (heart): when a
// 3D structure is in several links, the first one wins.

export const LINKS = [
  // Heart
  { uberon: 'UBERON_0002135', targets: ['anterior_leaflet_of_mitral_valve', 'posterior_leaflet_of_mitral_valve'] },
  { uberon: 'UBERON_0002134', targets: ['anterior_leaflet_of_tricuspid_valve', 'posterior_leaflet_of_tricuspid_valve', 'septal_leaflet_of_tricuspid_valve'] },
  { uberon: 'UBERON_0002146', targets: ['anterior_cusp_of_pulmonary_valve', 'posterior_cusp_of_pulmonary_valve'] },
  { uberon: 'UBERON_0002079', targets: ['cavity_of_atrium.left', 'wall_of_atrium.left'] },
  { uberon: 'UBERON_0002084', targets: ['cavity_of_ventricle.left'] },
  { uberon: 'UBERON_0001621', targets: [/coronary_artery/] },
  { uberon: 'UBERON_0000947', targets: ['ascending_aorta', 'arch_of_aorta', 'descending_aorta', 'descending_thoracic_aorta', 'abdominal_aorta'] },
  { uberon: 'UBERON_0000948', targets: [{ system: 'cardiac' }] },

  // Respiratory
  { uberon: 'UBERON_0003126', targets: ['trachea'] },
  { uberon: 'UBERON_0002185', targets: [/main_bronchus/] },
  { uberon: 'UBERON_0001103', targets: ['diaphragm'] },

  // Digestive
  { uberon: 'UBERON_0000945', targets: ['stomach'] },
  { uberon: 'UBERON_0001264', targets: ['pancreas', 'parenchyma_of_pancreas'] },
  { uberon: 'UBERON_0001043', targets: ['esophagus'] },
  { uberon: 'UBERON_0002114', targets: ['duodenum'] },
  { uberon: 'UBERON_0002116', targets: [/ileum/] },
  { uberon: 'UBERON_0002108', targets: [/jejunum|ileum|duodenum/] },
  { uberon: 'UBERON_0001155', targets: [/_colon$/] },
  { uberon: 'UBERON_0001154', targets: ['appendix'] },
  { uberon: 'UBERON_0001052', targets: ['rectum'] },
  { uberon: 'UBERON_0002110', targets: ['gallbladder'] },
  { uberon: 'UBERON_0001723', targets: ['tongue'] },
  { uberon: 'UBERON_0001044', targets: ['sublingual_gland', 'submandibular_gland'] },
  { uberon: 'UBERON_0001736', targets: ['submandibular_gland'] },

  // Urinary and reproductive
  { uberon: 'UBERON_0002113', targets: ['kidney'] },
  { uberon: 'UBERON_0001255', targets: ['urinary_bladder'] },
  { uberon: 'UBERON_0002367', targets: ['prostate'] },
  { uberon: 'UBERON_0000473', targets: ['testis'] },
  { uberon: 'UBERON_0001301', targets: ['epididymis'] },
  { uberon: 'UBERON_0001000', targets: ['deferent_duct'] },
  { uberon: 'UBERON_0000998', targets: ['seminal_vesicle'] },
  { uberon: 'UBERON_0000989', targets: ['corpus_cavernosum_of_penis', 'corpus_spongiosum_of_penis', 'glans_penis'] },

  // Endocrine, lymphatic, skin, eye
  { uberon: 'UBERON_0002369', targets: ['adrenal_gland'] },
  { uberon: 'UBERON_0000007', targets: ['pituitary_gland'] },
  { uberon: 'UBERON_0001905', targets: ['pineal_body'] },
  { uberon: 'UBERON_0002106', targets: ['spleen'] },
  { uberon: 'UBERON_0000014', targets: ['skin'] },
  { uberon: 'UBERON_0000970', targets: ['cornea', 'iris', 'lens', 'sclera', 'choroid', 'vitreous_body', 'optic_part_of_retina', 'anterior_chamber_of_eyeball'] },

  // Brain
  { uberon: 'UBERON_0002037', targets: ['cerebellum'] },
  { uberon: 'UBERON_0001896', targets: ['medulla_oblongata'] },
  { uberon: 'UBERON_0002421', targets: ['hippocampus'] },
  { uberon: 'UBERON_0001876', targets: ['amygdala'] },
  { uberon: 'UBERON_0001897', targets: ['thalamus'] },
  { uberon: 'UBERON_0001898', targets: ['hypothalamus'] },
  { uberon: 'UBERON_0001873', targets: ['caudate_nucleus'] },
  { uberon: 'UBERON_0001874', targets: ['putamen'] },
  { uberon: 'UBERON_0001875', targets: ['globus_pallidus'] },
  { uberon: 'UBERON_0003027', targets: ['cingulate_gyrus'] },
  { uberon: 'UBERON_0002021', targets: ['occipital_lobe'] },
  { uberon: 'UBERON_0002702', targets: ['middle_frontal_gyrus'] },
  { uberon: 'UBERON_0002771', targets: ['middle_temporal_gyrus'] },
];
