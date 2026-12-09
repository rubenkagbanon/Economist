// ════════════════════════════════════════════════════════════
// i18n.js — traductions FR / EN
// ════════════════════════════════════════════════════════════

let _lang = 'fr';

const I18N = {
  fr: {
    auth_welcome:"Bienvenue", auth_sync:"Votre compte est synchronisé sur tous vos appareils.",
    auth_login:"Connexion", auth_signup:"Créer un compte", auth_email:"Email", auth_pwd:"Mot de passe",
    auth_err_login:"Email ou mot de passe incorrect.", auth_btn_login:"Se connecter",
    auth_no_account:"Pas de compte ?", auth_has_account:"Déjà un compte ?", auth_ok_created:"Compte créé !", auth_ok_confirmation:"Compte créé ! Vérifiez votre e-mail pour confirmer votre inscription.", auth_btn_signup:"Créer mon compte",
    auth_err_fields:"Veuillez remplir tous les champs.", auth_err_short:"8 caractères minimum.",
    auth_err_match:"Les mots de passe ne correspondent pas.", auth_err_email:"Cet email est déjà utilisé.",
    password_manage:"Créer / modifier mon mot de passe", password_sub:"Utilisez ensuite votre e-mail et ce mot de passe pour vous connecter.",
    password_new:"Nouveau mot de passe", password_confirm:"Confirmer le mot de passe", password_save:"Enregistrer le mot de passe",
    password_saved:"Mot de passe enregistré.", password_save_error:"Impossible d'enregistrer le mot de passe.",
    password_send_code:"Envoyer le code", password_reset:"Réinitialiser",

    cat_une:"À la une", cat_eco:"Économie", cat_fin:"Finance", cat_pol:"Politiques", cat_soc:"Sociologie", cat_africa:"Afrique", cat_world:"Monde",
    cat_dro:"Droit", cat_tec:"Technologies", cat_health:"Santé", cat_ecol:"Écologie",
    cat_ia:"IA", cat_data:"Data Science", cat_other:"Autres",

    nav_propose:"Proposer un article", nav_write:"Écrire un article", nav_stats:"Mes statistiques", nav_about:"À propos",
    nav_admin:"Admin", nav_login:"S'abonner / Connexion", nav_logout:"Déconnexion", nav_privacy:"Confidentialité", nav_rules:"Conditions d’utilisation", footer_developed:"Développé par Ruben Kagbanon", footer_founder:"Fondateur Sosthene Jichi",

    lbl_rubrique:"Rubrique *", lbl_corps:"Corps de l'article *",
    lbl_kind:"Type de publication", kind_none:"Article (aucune mention)", kind_etude:"Étude", kind_recherche:"Recherche", kind_analyse:"Analyse", kind_memoire:"Mémoire", kind_these:"Thèse", kind_rapport:"Rapport", kind_tribune:"Tribune",

    admin_access:"Accès réservé à l'administrateur.", admin_btn_login:"Se connecter",
    admin_badge:"Espace administrateur", admin_members:"Membres", admin_codes:"Codes d'accès",
    admin_new_code:"Nouveau code", admin_new_code_ph:"ex: econglobe-vip", admin_max:"Utilisations max",
    admin_create:"Créer", admin_loading:"Chargement…", admin_arts:"Articles",
    admin_table_titre:"Titre", admin_table_auteur:"Auteur", admin_table_cat:"Rubrique",
    admin_table_date:"Date", admin_table_reads:"Lectures", admin_table_action:"Action",
    admin_delete:"Supprimer", admin_none_art:"Aucun article publié.",
    admin_member_name:"Nom", admin_member_email:"Email", admin_member_joined:"Inscrit le",
    admin_member_arts:"Articles", admin_member_profile:"Profil", admin_view:"Voir",
    admin_none_members:"Aucun membre inscrit.",

    toast_del_code:"Code supprimé.", toast_welcome:"Bon retour", toast_created:"Bienvenue",
    toast_logout:"Vous êtes déconnecté.", toast_profile:"Profil mis à jour.",
    toast_google_error:"Connexion Google impossible. Vérifiez la configuration OAuth Supabase.",
    toast_image_too_large:"Image trop lourde (max 4 Mo).", toast_image_compress_error:"Impossible de compresser cette image.", toast_invalid_image:"Format d’image invalide.",
    toast_profile_required:"Le prénom et le nom sont obligatoires.", toast_profile_save_error:"Impossible d’enregistrer le profil.", toast_articles_update_error:"Profil enregistré, mais certains articles n’ont pas pu être mis à jour.",
    toast_reset_email_sent:"Code envoyé par e-mail !", toast_reset_link_sent:"Si un compte existe pour cette adresse, un lien de réinitialisation vient d’être envoyé par e-mail.", toast_email_not_configured:"L’e-mail n’a pas pu être envoyé pour le moment. Réessayez dans quelques minutes.", toast_password_updated:"Mot de passe mis à jour ! Connectez-vous.",
    toast_delete_error:"Suppression impossible. Vérifiez votre connexion.", toast_required_fields:"Remplissez tous les champs obligatoires.", toast_invalid_email:"Adresse e-mail invalide.", toast_too_fast:"Merci de patienter une minute avant d’envoyer une nouvelle proposition.", toast_required_fields_proposal:"Remplissez les champs obligatoires (*).", toast_add_content:"Ajoutez du contenu à l’article.", toast_publish_error:"Publication impossible.", toast_submit_error:"Envoi pour validation impossible.", toast_submit_success:"Article bien envoyé pour validation.", toast_id_error:"impossible d'obtenir un identifiant d'article.", toast_user_error:"Une erreur est survenue. Actualisez la page puis réessayez.", toast_generic_error:"Une erreur est survenue. Actualisez la page puis réessayez.", toast_save_error:"Votre travail n’a pas pu être enregistré. Vérifiez votre connexion puis réessayez.",
    toast_login_required:"Connectez-vous pour proposer un article.", toast_enter_email:"Entrez votre e-mail.", toast_account_missing:"Aucun compte associé à cet e-mail.", toast_code_sent:"Code envoyé à {email}.", toast_code_active:"Un code actif existe déjà pour {email}.", toast_code_not_configured:"E-mail non configuré (voir js/email.js). Code créé : {code}",
    toast_enter_code:"Entrez un code.", toast_code_exists:"Ce code existe déjà.", toast_code_created:"Code « {code} » créé ({max} utilisations maximum).", toast_account_deleted:"Compte supprimé.",
    code_invalid:"Code incorrect.", code_unassigned:"Ce code n’est pas associé à votre adresse e-mail.", code_exhausted:"Code épuisé.", code_too_many:"Trop d’essais. Réessayez dans une heure.", code_expired:"Code incorrect ou expiré. Redemandez un code.", code_in_use:"Ce compte rédige déjà sur un autre appareil.", account_not_found:"Compte introuvable.", session_expired:"Votre session a expiré. Reconnectez-vous et réessayez.", session_permission:"L’accès au code est refusé pour cette session. Reconnectez-vous puis réessayez.",
    confirm_delete_code:"Supprimer ce code ?", confirm_delete_proposal:"Supprimer cette proposition ?", confirm_delete_article:"Supprimer cet article ?", confirm_reject_article:"Rejeter et supprimer cet article ?", confirm_delete_account:"Supprimer définitivement le compte {email} ?",

    about_label:"À propos", about_intro_title:"EconGlobe",
    about_intro_desc:"Une plateforme pour découvrir, comprendre et faire connaître les travaux qui contribuent à mieux comprendre notre monde.",
    about_mission_title:"Notre mission", about_mission_1:"Chaque année, des milliers de recherches, mémoires, études, enquêtes, rapports et projets sont réalisés par des étudiants, des chercheurs, des professionnels, des institutions et des personnes passionnées par leur domaine. Pourtant, beaucoup de ces travaux restent peu connus, parfois même en dehors du cadre dans lequel ils ont été réalisés.", about_mission_2:"Notre plateforme permet à toute personne ayant déjà réalisé un travail pertinent de le résumer et de le partager sous la forme d’un article accessible à un public plus large. Chaque contribution est examinée avant publication afin de sélectionner des travaux qui présentent un intérêt pour nos lecteurs et qui peuvent apporter des connaissances, des éclairages ou des solutions utiles.", about_mission_3:"Notre objectif est de rapprocher la recherche et le public. En faisant circuler des connaissances déjà produites, nous voulons permettre à chacun de découvrir ce qui a été étudié, ce qui a été observé, ce qui fonctionne, ce qui peut être amélioré et ce que nous pouvons en apprendre.", about_mission_4:"Parce que les idées et les connaissances peuvent contribuer à résoudre des problèmes concrets, à améliorer nos décisions et à faire progresser nos sociétés, EconGlobe souhaite contribuer, à son échelle, à la construction d’un monde plus informé, plus innovant et capable d’apprendre de ce qui a déjà été fait.",
    about_domains_title:"Nos domaines", about_domains_1:"EconGlobe s’intéresse à tous les travaux qui permettent de mieux comprendre notre monde et ses transformations : économie, finance, politique, sociologie, droit, technologie, santé, société, environnement, intelligence artificielle, data science, ainsi que de nombreux autres domaines.", about_domains_2:"L’économie occupe une place particulière dans notre ligne éditoriale, car comprendre comment les ressources, les institutions, les marchés et les sociétés évoluent permet aussi de mieux comprendre les choix qui façonnent notre avenir.",
    about_open_title:"Un espace ouvert", about_open_1:"EconGlobe est ouvert à tous ceux qui souhaitent faire connaître un travail qu’ils ont déjà réalisé.", about_open_2:"Étudiant, chercheur, professionnel, institution ou particulier, chacun peut proposer un travail issu d’une recherche, d’un mémoire, d’une étude, d’une enquête, d’un projet ou de toute autre démarche apportant un contenu pertinent.", about_open_3:"Les travaux proposés sont examinés par notre équipe avant publication. Notre objectif est de préserver un espace sérieux, accessible et utile, tout en permettant à des travaux parfois peu visibles de trouver un nouveau public.",
    about_participate_title:"Lire, découvrir et participer", about_participate_1:"Explorez les articles publiés, découvrez leurs auteurs et parcourez les différentes thématiques d’EconGlobe.", about_participate_2:"Vous avez réalisé un travail que vous souhaitez faire connaître ?", about_participate_cta:"Proposez-le à notre rédaction.", about_participate_3:"Après examen, votre travail pourra être résumé et présenté sous la forme d’un article afin de permettre à davantage de personnes de le découvrir, de le comprendre et d’en tirer des enseignements.",
    about_team_title:"L’équipe", about_founder_label:"Fondateur", about_founder_name:"Sosthene Jichi", about_developer_label:"Développeur", about_developer_name:"Ruben Kagbanon",
    home_coming:"À paraître", home_desc:"Nos rédacteurs travaillent sur de nouveaux articles.",
    home_none_all:"Aucun article publié pour l'instant.", home_none_cat:"Aucun article en «",
    home_cta:"Proposer un article", home_alire:"À lire aussi", home_par:"Par", home_read:"de lecture",
    home_back:"Retour",

    del_confirm:"Supprimer définitivement cet article ?", del_done:"Article supprimé.",

    profile_not_found:"Profil introuvable.", profile_member:"Membre depuis le", profile_reader:"Lecteur",
    profile_writer:"Rédacteur", profile_edit:"Modifier mon profil", profile_share:"Partager le profil", profile_level:"Profil / affiliation", profile_org_types:"Type d’organisation",
    level_licence:"Licence", level_master:"Master", level_doctorat:"Doctorat / PhD", level_professor:"Professor",
    level_magazine:"Média / magazine", level_firm:"Entreprise", level_institution:"Institution", level_association:"Association / ONG",
    profile_shared:"Lien du profil copié.", profile_share_error:"Impossible de copier le lien.", article_share:"Partager", article_shared:"Lien de l’article copié.", article_share_error:"Impossible de copier le lien de l’article.", profile_arts:"Articles publiés",
    profile_none:"Aucun article publié.",

    write_connect:"Connectez-vous pour voir vos statistiques.",

    propose_title:"Proposer un", propose_article:"article", propose_sub:"Vous souhaitez écrire pour EconGlobe ? Décrivez votre idée. Si retenue, vous recevrez un code d'accès par e-mail.", propose_contact:"Votre contact", propose_idea:"Votre idée", propose_submit:"Envoyer ma proposition", propose_link:"Proposer un article", propose_first:"Prénom *", propose_first_ph:"Jean", propose_last:"Nom *", propose_last_ph:"Dupont", propose_email:"Email *", propose_email_ph:"votre@email.com", propose_email_note:"Vous recevrez votre code si votre idée est retenue.", propose_job:"Profession", propose_subject:"Sujet *", propose_motivation:"Motivation (optionnel)", propose_select:"— Sélectionner —", propose_subject_ph:"Décrivez brièvement votre idée…", propose_motivation_ph:"Pourquoi ce sujet ?", propose_job_ph:"Économiste, étudiant…", proposal_sent_title:"Proposition envoyée.", proposal_sent_text:"Votre demande a été transmise à la rédaction. Si retenue, vous recevrez un code à",
    write_title:"Écrire un", write_article:"article", write_sub:"Connectez-vous et entrez votre code d'accès pour rédiger.", write_login_required:"Vous devez être connecté pour rédiger.", write_or:"ou", write_code_label:"Code d'accès rédacteur", write_code_prompt:"Entrez votre code reçu par e-mail.", write_no_code:"Pas de code ?", write_unlock:"Déverrouiller", write_code_error:"Code incorrect.", write_author:"Auteur *", write_author_ph:"Prénom Nom", write_title_label:"Titre *", write_title_ph:"Un titre précis…", write_characters:"80 caractères", write_deck:"Chapeau *", write_deck_ph:"Résumé 2-3 lignes…", write_deck_hint:"En italique sous le titre", write_cover:"Image de couverture (optionnel)", write_upload_image:"Cliquer pour charger une image", write_image_hint:"JPG, PNG, WebP · ou URL ci-dessous", write_url_ph:"https://… (URL alternative)", write_required:"* obligatoires", write_preview:"Aperçu", write_save_draft:"Sauvegarder le brouillon", write_saving_draft:"Sauvegarde…", toast_draft_saved:"Brouillon sauvegardé sur votre compte.", write_publish:"Envoyer pour validation", write_published:"Article envoyé pour validation.", write_visible:"L’article sera visible sur le site après validation par l’administrateur.", write_read_article:"Écrire un autre article →",

    stats_articles:"Articles", stats_reads:"Lectures", stats_words:"Mots écrits", admin_pending_title:"Articles en attente de validation", admin_pending_empty:"Aucun article en attente.", admin_preview:"Aperçu", admin_publish:"Publier", toast_article_published:"Article publié sur le site.", toast_article_rejected:"Article rejeté et supprimé.",
    stats_avg:"Lectures / article", stats_my:"Mes articles", stats_table_titre:"Titre",
    stats_table_cat:"Rubrique", stats_table_date:"Date", stats_table_reads:"Lectures",
    stats_table_action:"Action", stats_none:"Vous n'avez publié aucun article.",
    search_label:"Rechercher", search_placeholder:"Articles, auteurs…", search_users:"Utilisateurs", search_articles:"Articles", search_empty:"Aucun résultat",
    editor_paragraph:"Paragraphe", editor_h1:"Titre H1", editor_h2:"Sous-titre H2", editor_h3:"Sous-titre H3", editor_image:"Image", editor_quote:"Citation", editor_separator:"Séparateur", editor_info:"Info", editor_sources:"Sources", editor_credits:"Crédits", editor_para_ph:"Écrivez un paragraphe…", editor_h1_ph:"Titre H1…", editor_h2_ph:"Sous-titre H2…", editor_h3_ph:"Sous-titre H3…", editor_quote_ph:"Citation…", editor_info_label:"Encadré d'information", editor_info_ph:"Texte de l'encadré…", editor_sources_ph:"Une source par ligne… URL ou [texte](https://lien)", editor_credits_ph:"Rédigé par…, sources…", editor_caption_ph:"Légende (optionnel)", editor_add_paragraph:"Ajouter un paragraphe de texte", editor_add_h1:"Ajouter un titre principal", editor_add_h2:"Ajouter un grand sous-titre", editor_add_h3:"Ajouter un petit sous-titre", editor_add_quote:"Ajouter une citation mise en avant", editor_add_separator:"Ajouter un séparateur visuel", editor_add_info:"Ajouter un encadré d'information", editor_add_sources:"Ajouter les sources bibliographiques", editor_add_credits:"Ajouter les crédits ou les auteurs", editor_add_image:"Ajouter une image dans l'article",
    editor_choose:"Choisir le type de bloc", editor_add_here:"+ Ajouter ici", editor_add_title:"Insérer un bloc à cet emplacement", editor_type:"Type", editor_delete:"Supprimer ce bloc",
    loading:"EconGlobe · Connexion à la base…", footer_rights:"Tous droits réservés.", privacy_search:"Rechercher dans la politique de confidentialité", rules_search:"Rechercher dans les conditions d’utilisation", privacy_nav_title:"Politique de confidentialité", privacy_nav_collect:"Informations collectées", privacy_nav_use:"Utilisation", privacy_nav_sharing:"Partage et services tiers", privacy_nav_rights:"Vos droits", privacy_nav_contact:"Contact", rules_nav_title:"Conditions d’utilisation", rules_nav_account:"Compte et accès", rules_nav_content:"Contenus et droits", rules_nav_safety:"Sécurité et modération", rules_nav_contact:"Contact"
  },
  en: {
    auth_welcome:"Welcome", auth_sync:"Your account is synced across all your devices.",
    auth_login:"Log in", auth_signup:"Create account", auth_email:"Email", auth_pwd:"Password",
    auth_err_login:"Incorrect email or password.", auth_btn_login:"Log in",
    auth_no_account:"No account?", auth_has_account:"Already have an account?", auth_ok_created:"Account created!", auth_ok_confirmation:"Account created! Check your email to confirm your registration.", auth_btn_signup:"Create my account",
    auth_err_fields:"Please fill in all fields.", auth_err_short:"8 characters minimum.",
    auth_err_match:"Passwords do not match.", auth_err_email:"This email is already in use.",
    password_manage:"Create / change my password", password_sub:"Then use your email and this password to log in.",
    password_new:"New password", password_confirm:"Confirm password", password_save:"Save password",
    password_saved:"Password saved.", password_save_error:"Unable to save the password.",
    password_send_code:"Send code", password_reset:"Reset password",

    cat_une:"Front page", cat_eco:"Economy", cat_fin:"Finance", cat_pol:"Politics", cat_soc:"Sociology", cat_africa:"Africa", cat_world:"World",
    cat_dro:"Law", cat_tec:"Technology", cat_health:"Health", cat_ecol:"Ecology",
    cat_ia:"AI", cat_data:"Data Science", cat_other:"Other",

    nav_propose:"Submit an article", nav_write:"Write an article", nav_stats:"My statistics", nav_about:"About",
    nav_admin:"Admin", nav_login:"Subscribe / Log in", nav_logout:"Log out", nav_privacy:"Privacy", nav_rules:"Terms of Use", footer_developed:"Developed by Ruben Kagbanon", footer_founder:"Founder Sosthene Jichi",

    lbl_rubrique:"Category *", lbl_corps:"Article body *",
    lbl_kind:"Publication type", kind_none:"Article (no label)", kind_etude:"Study", kind_recherche:"Research", kind_analyse:"Analysis", kind_memoire:"Dissertation", kind_these:"Thesis", kind_rapport:"Report", kind_tribune:"Op-ed",

    admin_access:"Access restricted to the administrator.", admin_btn_login:"Log in",
    admin_badge:"Administrator area", admin_members:"Members", admin_codes:"Access codes",
    admin_new_code:"New code", admin_new_code_ph:"e.g. econglobe-vip", admin_max:"Max uses",
    admin_create:"Create", admin_loading:"Loading…", admin_arts:"Articles",
    admin_table_titre:"Title", admin_table_auteur:"Author", admin_table_cat:"Category",
    admin_table_date:"Date", admin_table_reads:"Reads", admin_table_action:"Action",
    admin_delete:"Delete", admin_none_art:"No article published yet.",
    admin_member_name:"Name", admin_member_email:"Email", admin_member_joined:"Joined on",
    admin_member_arts:"Articles", admin_member_profile:"Profile", admin_view:"View",
    admin_none_members:"No members yet.",

    toast_del_code:"Code deleted.", toast_welcome:"Welcome back", toast_created:"Welcome",
    toast_logout:"You have been logged out.", toast_profile:"Profile updated.",
    toast_google_error:"Google sign-in failed. Check the Supabase OAuth configuration.",
    toast_image_too_large:"Image is too large (max 4 MB).", toast_image_compress_error:"Unable to compress this image.", toast_invalid_image:"Invalid image format.",
    toast_profile_required:"First name and last name are required.", toast_profile_save_error:"Unable to save the profile.", toast_articles_update_error:"Profile saved, but some articles could not be updated.",
    toast_reset_email_sent:"Code sent by email!", toast_reset_link_sent:"If an account exists for this address, a reset link has just been sent by email.", toast_email_not_configured:"The email could not be sent right now. Please try again in a few minutes.", toast_password_updated:"Password updated! Log in.",
    toast_delete_error:"Unable to delete. Check your connection.", toast_required_fields:"Please fill in all required fields.", toast_invalid_email:"Invalid email address.", toast_too_fast:"Please wait a minute before sending another proposal.", toast_required_fields_proposal:"Please fill in the required fields (*).", toast_add_content:"Add some content to the article.", toast_publish_error:"Unable to publish.", toast_submit_error:"Unable to submit for review.", toast_submit_success:"Article successfully submitted for review.", toast_id_error:"unable to get an article ID.", toast_user_error:"Something went wrong. Refresh the page and try again.", toast_generic_error:"Something went wrong. Refresh the page and try again.", toast_save_error:"Your work could not be saved. Check your connection and try again.",
    toast_login_required:"Log in to submit an article.", toast_enter_email:"Enter your email.", toast_account_missing:"No account is associated with this email.", toast_code_sent:"Code sent to {email}.", toast_code_active:"An active code already exists for {email}.", toast_code_not_configured:"Email is not configured (see js/email.js). Code created: {code}",
    toast_enter_code:"Enter a code.", toast_code_exists:"This code already exists.", toast_code_created:"Code “{code}” created ({max} maximum uses).", toast_account_deleted:"Account deleted.",
    code_invalid:"Incorrect code.", code_unassigned:"This code is not associated with your email address.", code_exhausted:"Code exhausted.", code_too_many:"Too many attempts. Try again in an hour.", code_expired:"Incorrect or expired code. Request a new code.", code_in_use:"This account is already writing on another device.", account_not_found:"Account not found.", session_expired:"Your session has expired. Please reconnect and try again.", session_permission:"This access is denied for the current session. Please reconnect and try again.",
    confirm_delete_code:"Delete this code?", confirm_delete_proposal:"Delete this proposal?", confirm_delete_article:"Delete this article?", confirm_reject_article:"Reject and delete this article?", confirm_delete_account:"Permanently delete the account {email}?",

    about_label:"About", about_intro_title:"EconGlobe",
    about_intro_desc:"A platform for discovering, understanding and sharing work that helps us better understand our world.",
    about_mission_title:"Our mission", about_mission_1:"Every year, thousands of research projects, dissertations, studies, investigations, reports and other projects are produced by students, researchers, professionals, institutions and people passionate about their fields. Yet many of these works remain little known, sometimes even beyond the setting in which they were carried out.", about_mission_2:"Our platform allows anyone who has completed relevant work to summarize it and share it as an article accessible to a wider audience. Every contribution is reviewed before publication so we can select work that interests our readers and can offer useful knowledge, insight or solutions.", about_mission_3:"Our aim is to bring research and the public closer together. By circulating knowledge that already exists, we want everyone to discover what has been studied, observed and shown to work, what can be improved, and what we can learn from it.", about_mission_4:"Because ideas and knowledge can help solve concrete problems, improve our decisions and advance our societies, EconGlobe wants to contribute, at its own scale, to building a more informed and innovative world that can learn from what has already been done.",
    about_domains_title:"Our fields", about_domains_1:"EconGlobe is interested in work that helps us better understand our world and its transformations: economics, finance, politics, sociology, law, technology, health, society, the environment, artificial intelligence, data science and many other fields.", about_domains_2:"Economics holds a special place in our editorial approach, because understanding how resources, institutions, markets and societies evolve also helps us understand the choices shaping our future.",
    about_open_title:"An open space", about_open_1:"EconGlobe is open to everyone who wants to make work they have already completed known to a wider audience.", about_open_2:"Students, researchers, professionals, institutions and individuals can all propose work based on research, a dissertation, a study, an investigation, a project or any other process that produces relevant content.", about_open_3:"Proposed work is reviewed by our team before publication. Our aim is to preserve a serious, accessible and useful space, while helping work that is sometimes overlooked find a new audience.",
    about_participate_title:"Read, discover and participate", about_participate_1:"Explore published articles, discover their authors and browse EconGlobe’s different topics.", about_participate_2:"Have you completed work you would like to share?", about_participate_cta:"Submit it to our editorial team.", about_participate_3:"After review, your work may be summarized and presented as an article, allowing more people to discover it, understand it and learn from it.",
    about_team_title:"Team", about_founder_label:"Founder", about_founder_name:"Sosthene Jichi", about_developer_label:"Developer", about_developer_name:"Ruben Kagbanon",
    home_coming:"Coming soon", home_desc:"Our writers are working on new articles.",
    home_none_all:"No articles published yet.", home_none_cat:"No articles in «",
    home_cta:"Submit an article", home_alire:"Also worth reading", home_par:"By", home_read:"read",
    home_back:"Back",

    del_confirm:"Permanently delete this article?", del_done:"Article deleted.",

    profile_not_found:"Profile not found.", profile_member:"Member since", profile_reader:"Reader",
    profile_writer:"Writer", profile_edit:"Edit my profile", profile_share:"Share profile", profile_level:"Profile / affiliation", profile_org_types:"Organization type",
    level_licence:"Bachelor's degree", level_master:"Master's degree", level_doctorat:"PhD", level_professor:"Professor",
    level_magazine:"Media / magazine", level_firm:"Company", level_institution:"Institution", level_association:"Association / NGO",
    profile_shared:"Profile link copied.", profile_share_error:"Unable to copy the link.", article_share:"Share", article_shared:"Article link copied.", article_share_error:"Unable to copy the article link.", profile_arts:"Published articles",
    profile_none:"No articles published.",

    write_connect:"Log in to see your stats.",

    propose_title:"Submit an", propose_article:"article", propose_sub:"Would you like to write for EconGlobe? Describe your idea. If selected, you will receive an access code by email.", propose_contact:"Your contact details", propose_idea:"Your idea", propose_submit:"Submit my proposal", propose_link:"Submit an article", propose_first:"First name *", propose_first_ph:"Jean", propose_last:"Last name *", propose_last_ph:"Smith", propose_email:"Email *", propose_email_ph:"your@email.com", propose_email_note:"You will receive your code if your idea is selected.", propose_job:"Profession", propose_subject:"Subject *", propose_motivation:"Motivation (optional)", propose_select:"— Select —", propose_subject_ph:"Briefly describe your idea…", propose_motivation_ph:"Why this topic?", propose_job_ph:"Researcher, student…", proposal_sent_title:"Proposal sent.", proposal_sent_text:"Your request was sent to the editorial team. If selected, you will receive a code at",
    write_title:"Write an", write_article:"article", write_sub:"Log in and enter your access code to start writing.", write_login_required:"You must be logged in to write.", write_or:"or", write_code_label:"Writer access code", write_code_prompt:"Enter the code you received by email.", write_no_code:"No code?", write_unlock:"Unlock", write_code_error:"Incorrect code.", write_author:"Author *", write_author_ph:"First name Last name", write_title_label:"Title *", write_title_ph:"A precise title…", write_characters:"80 characters", write_deck:"Deck *", write_deck_ph:"2-3 line summary…", write_deck_hint:"Italicized below the title", write_cover:"Cover image (optional)", write_upload_image:"Click to upload an image", write_image_hint:"JPG, PNG, WebP · or URL below", write_url_ph:"https://… (alternative URL)", write_required:"* required", write_preview:"Preview", write_save_draft:"Save draft", write_saving_draft:"Saving…", toast_draft_saved:"Draft saved to your account.", write_publish:"Submit for review", write_published:"Article submitted for review.", write_visible:"The article will appear on the site after administrator approval.", write_read_article:"Write another article →",

    stats_articles:"Articles", stats_reads:"Reads", stats_words:"Words written", admin_pending_title:"Articles awaiting review", admin_pending_empty:"No articles awaiting review.", admin_preview:"Preview", admin_publish:"Publish", toast_article_published:"Article published on the site.", toast_article_rejected:"Article rejected and deleted.",
    stats_avg:"Reads / article", stats_my:"My articles", stats_table_titre:"Title",
    stats_table_cat:"Category", stats_table_date:"Date", stats_table_reads:"Reads",
    stats_table_action:"Action", stats_none:"You haven't published any articles yet.",
    search_label:"Search", search_placeholder:"Articles, authors…", search_users:"Users", search_articles:"Articles", search_empty:"No results",
    editor_paragraph:"Paragraph", editor_h1:"H1 title", editor_h2:"H2 subtitle", editor_h3:"H3 subtitle", editor_image:"Image", editor_quote:"Quote", editor_separator:"Separator", editor_info:"Info", editor_sources:"Sources", editor_credits:"Credits", editor_para_ph:"Write a paragraph…", editor_h1_ph:"H1 title…", editor_h2_ph:"H2 subtitle…", editor_h3_ph:"H3 subtitle…", editor_quote_ph:"Quote…", editor_info_label:"Information box", editor_info_ph:"Box text…", editor_sources_ph:"One source per line… URL or [text](https://link)", editor_credits_ph:"Written by…, sources…", editor_caption_ph:"Caption (optional)", editor_add_paragraph:"Add a text paragraph", editor_add_h1:"Add a main title", editor_add_h2:"Add a large subtitle", editor_add_h3:"Add a small subtitle", editor_add_quote:"Add a highlighted quote", editor_add_separator:"Add a visual separator", editor_add_info:"Add an information box", editor_add_sources:"Add bibliographic sources", editor_add_credits:"Add credits or authors", editor_add_image:"Add an image to the article",
    editor_choose:"Choose a block type", editor_add_here:"+ Add here", editor_add_title:"Insert a block at this position", editor_type:"Type", editor_delete:"Delete this block",
    loading:"EconGlobe · Connecting to database…", footer_rights:"All rights reserved.", privacy_search:"Search the privacy policy", rules_search:"Search the Terms of Use", privacy_nav_title:"Privacy Policy", privacy_nav_collect:"Information collected", privacy_nav_use:"How we use information", privacy_nav_sharing:"Sharing and third-party services", privacy_nav_rights:"Your rights", privacy_nav_contact:"Contact", rules_nav_title:"Terms of Use", rules_nav_account:"Account and access", rules_nav_content:"Content and rights", rules_nav_safety:"Safety and moderation", rules_nav_contact:"Contact"
  }
};

// Rubriques : traduction fr → en (les articles stockent toujours le nom fr)
const CAT_EN = {
  'Économie':'Economy', 'Finance':'Finance', 'Politiques':'Politics', 'Sociologie':'Sociology',
  'Afrique':'Africa', 'Monde':'World', 'Droit':'Law', 'Technologies':'Technology', 'Santé':'Health',
  'Écologie':'Ecology', 'IA':'AI', 'Data Science':'Data Science', 'Autres':'Other', 'Autre':'Other'
};
const MONTH_EN = {
  'janvier':'January','février':'February','mars':'March','avril':'April','mai':'May','juin':'June',
  'juillet':'July','août':'August','septembre':'September','octobre':'October','novembre':'November','décembre':'December'
};

function t(key){
  return ((I18N[_lang] && I18N[_lang][key]) || (I18N.fr[key]) || key)
    .replace(/Economist/g,'EconGlobe')
    .replace(/economist-vip/g,'econglobe-vip');
}
function tf(key, values={}){
  return t(key).replace(/\{(\w+)\}/g,(_,name)=>values[name]===undefined?`{${name}}`:values[name]);
}
function normalizeCategory(cat){
  const value = String(cat || '').trim();
  if(!value) return 'Autres';
  const direct = {
    'Autre':'Autres','Autres':'Autres','Other':'Autres','Others':'Autres',
    'Afrique':'Autres','Africa':'Autres','Monde':'Autres','World':'Autres'
  };
  if(direct[value]) return direct[value];
  const label = value.toLowerCase();
  if(label.includes('autres') || label.includes('other') || label.includes('others')) return 'Autres';
  const canonical = {
    'économie':'Économie','finance':'Finance','politiques':'Politiques','sociologie':'Sociologie',
    'droit':'Droit','technologies':'Technologies','santé':'Santé','écologie':'Écologie','ia':'IA',
    'data science':'Data Science','economy':'Économie','politics':'Politiques','sociology':'Sociologie',
    'law':'Droit','technology':'Technologies','health':'Santé','ecology':'Écologie','ai':'IA'
  };
  const lowered = value.toLowerCase();
  if(canonical[lowered]) return canonical[lowered];
  return 'Autres';
}
function tCat(cat){
  const normalized = normalizeCategory(cat);
  return _lang==='en' ? (CAT_EN[normalized] || normalized) : normalized;
}
// Type de publication (étude, thèse…) : libellé traduit, vide si aucun
const ARTICLE_KINDS=['etude','recherche','analyse','memoire','these','rapport','tribune'];
function tKind(kind){
  return ARTICLE_KINDS.includes(kind) ? t(`kind_${kind}`) : '';
}
// Mention affichée après le temps de lecture (rien pour un article simple)
function kindBadge(a){
  const label=tKind(a?.kind);
  return label ? `<span class="dot"></span><span class="art-kind">${label}</span>` : '';
}
function tEmptyCategory(cat){
  return _lang==='en'
    ? `No articles in “${tCat(cat)}” for now.`
    : `Aucun article en « ${tCat(cat)} » pour l'instant.`;
}
function tDate(dateStr){
  // Le texte vient de la base (modifiable par les membres) : toujours échappé
  if(_lang!=='en' || !dateStr) return esc(dateStr||'');
  let out = dateStr;
  Object.keys(MONTH_EN).forEach(fr=>{ out = out.replace(new RegExp(fr,'i'), MONTH_EN[fr]); });
  return esc(out);
}
function applyTranslations(){
  document.querySelectorAll('[data-i18n]').forEach(el=>{
    el.textContent = t(el.getAttribute('data-i18n'));
  });
  document.querySelectorAll('[data-i18n-placeholder]').forEach(el=>{
    el.placeholder = t(el.getAttribute('data-i18n-placeholder'));
  });
  document.querySelectorAll('[data-i18n-title]').forEach(el=>{
    el.title = t(el.getAttribute('data-i18n-title'));
  });
}
function updateLangButton(){
  const btn=document.getElementById('lang-toggle');
  if(btn) btn.textContent = _lang==='fr' ? 'EN' : 'FR';
  document.querySelectorAll('.help-lang').forEach(helpButton=>{
    helpButton.textContent = _lang==='fr' ? 'EN' : 'FR';
  });
}
const legalFrenchContent = new Map();
function setLegalText(selector, translations){
  document.querySelectorAll(selector).forEach((el,index)=>{
    if(!legalFrenchContent.has(el)) legalFrenchContent.set(el, el.innerHTML);
    if(_lang==='en' && translations[index]!==undefined) el.innerHTML=translations[index];
    if(_lang==='fr') el.innerHTML=legalFrenchContent.get(el);
  });
}
function translateLegalPages(){
  setLegalText('.help-article-kicker', ['Help Center','Help Center']);
  setLegalText('.help-back', ['Back to site','Back to site']);
  setLegalText('.help-sidebar-label', ['EconGlobe Help','EconGlobe Help']);
  setLegalText('#privacy-article .help-article-kicker', ['Privacy and data']);
  setLegalText('#rules-article .help-article-kicker', ['Rules and policies']);
  setLegalText('#privacy-article > h2', ['Privacy Policy']);
  setLegalText('#rules-article > h2', ['Terms of Use']);
  setLegalText('#privacy-article .help-article-lead', ['At EconGlobe, we want you to understand what information is used to operate the platform, publish articles and protect your account.']);
  setLegalText('#rules-article .help-article-lead', ['These terms explain how to use EconGlobe, publish content and participate responsibly on the platform.']);
  setLegalText('.help-updated', ['Last updated: November 18, 2026','Last updated: November 10, 2026']);
  setLegalText('.help-callout strong', ['In brief','In brief']);
  setLegalText('#privacy-article .help-callout p', ['This policy explains what information EconGlobe receives, how it is used and what choices you have to manage your data.']);
  setLegalText('#rules-article .help-callout p', ['EconGlobe is an open editorial platform dedicated to showcasing and sharing works, research, studies, dissertations, discoveries and reflections across different fields. Submitted content must concern work already completed by its author and is reviewed before possible publication on the platform.', 'By using EconGlobe, you agree to respect other users, copyrights, privacy, the accuracy of submitted information, and the platform submission and publication rules.']);
  setLegalText('#privacy-article .help-sidebar a', ['Privacy Policy','Information collected','How we use information','Sharing and third-party services','Your rights','Contact']);
  setLegalText('#rules-article .help-sidebar a', ['Terms of Use','Account and access','Content and rights','Safety and moderation','Contact']);
  setLegalText('#privacy-article section h2', ['Purpose of this policy','Information collected','How we use information','Sharing and third-party services','Retention and security','Your rights','Changes to this policy','Contact us']);
  setLegalText('#privacy-article section h3', ['Information you provide','Usage-related information','Google sign-in']);
  setLegalText('#privacy-article section p', [
    'This policy applies to the EconGlobe website and its reading, search, account creation and article publishing features.',
    'It explains the information we receive, how it is used and the choices available to you. It does not replace the service rules available on the <a href="/?page=rules" onclick="event.preventDefault();showPage(\'rules\')">Terms of Use</a> page.',
    'When you create or update an account, we may receive your first name, last name, email address, biography and profile photo. When you publish, we store the title, deck, text, images, sources and credits associated with the article.',
    'The service may record information needed to operate, such as your sign-in session, selected language, visual theme and article reading statistics.',
    'Location: on your first visit, your browser asks whether you allow EconGlobe to know your position. If you accept, we record your country, region, city, district and GPS coordinates; if you decline, we only estimate your country from your device’s time zone. You are only asked once; if you have an account, the request may exceptionally be repeated once to update your position. The sections and authors you read are also noted, only in your browser, to suggest articles close to your interests.',
    'If you choose Google OAuth, Supabase Auth processes the information needed to sign you in, including your email address and public Google profile information.',
    'We use this information to create and secure accounts, display profiles and articles, enable search, manage publishing rights, measure readership and improve EconGlobe. Your location is used to highlight, among others, articles from your country and to compile statistics on where our readers come from; it is never displayed on the site and only the EconGlobe administrator can access it.',
    'This processing is based on performing the service you request (account, proposal, publication), on your consent when you choose Google sign-in, allow access to your position or send us a proposal (you can withdraw location access at any time in your browser settings), and on our legitimate interest in securing the platform and counting article reads.',
    'User-published content may be publicly visible depending on the site features. Do not publish personal information you want to keep private.',
    'We use service providers needed to operate the platform: GitHub Pages (GitHub, Inc.) for hosting, Supabase for authentication and application storage, Google for OAuth sign-in, Resend to send service emails and BigDataCloud to convert a position into a country, region and city (this service only receives a position rounded to about one kilometre). These providers may process data outside Côte d’Ivoire; we only share what the service requires.',
    'We do not sell your personal information. We may disclose information when required by law, to protect the service or to respond to a valid legal request.',
    'Account and profile: kept while your account is active, then deleted within 30 days of your deletion request. Published articles: kept until removed by the author or by moderation. Article proposals not selected: deleted no later than 12 months after submission. Reading statistics: kept as per-article counters. Location: kept for no more than 24 months after your last visit, or deleted sooner on request.',
    'We apply reasonable security measures. However, no online service can guarantee absolute protection against every risk.',
    'Depending on your situation and applicable law, you may request access to, correction of or deletion of your data, as well as information about its processing. You may also object to processing or withdraw your consent at any time.',
    'To exercise these rights, write to <a href="mailto:econglobe26@gmail.com">econglobe26@gmail.com</a> from the email address linked to your account. We reply within one month and may request additional information to verify your identity.',
    'If you believe your rights have not been respected, you may contact the Côte d’Ivoire telecommunications/ICT regulator (ARTCI, <a href="https://www.artci.ci" target="_blank" rel="noopener">www.artci.ci</a>), competent under Law No. 2013-450 on personal data protection, or the data protection authority of your country of residence.',
    'We may update this policy when the service changes or regulations require it. The update date at the top of this page identifies the current version.',
    'The data controller is EconGlobe. For questions about this policy or your data, write to <a href="mailto:econglobe26@gmail.com">econglobe26@gmail.com</a>.'
  ]);
  setLegalText('#rules-article section h3', ['1. Account and access','2. Content and rights','3. Safety and moderation','4. How the service works','5. Personal data','6. Contact']);
  setLegalText('#rules-article section h4', ['Authorized publishing','Accuracy and transparency','Our actions']);
  setLegalText('#rules-article section p', [
    'You must provide accurate information when creating your account and protect your credentials. You may not use another person’s account, share restricted access or attempt to bypass the service controls.',
    'Access to writing and publishing may require approval or a code provided by EconGlobe. This control helps preserve the quality and security of the platform.',
    'You remain responsible for the text, images, sources and links you add. You must have the necessary permissions and respect copyrights, trademarks and the privacy of people mentioned.',
    'Articles should be written in good faith. When appropriate, cite your sources and clearly distinguish facts, analysis, opinions and content generated or assisted by a tool.',
    'You may not publish illegal, fraudulent, defamatory, hateful, misleading or harmful content, content that violates another person’s rights, or content intended to disrupt the service.',
    'EconGlobe may hide or remove content, limit a feature or suspend an account when a rule is broken, a security risk is identified or a legal obligation requires it.',
    'The service may change, be updated or experience temporary interruptions. Reading statistics, recommendations and article visibility may vary as the platform operates.',
    'EconGlobe does not guarantee that every piece of content will be published, recommended or available without interruption.',
    'Data related to your account and use of the service is handled according to our <a href="/?page=privacy" onclick="event.preventDefault();showPage(\'privacy\')">Privacy Policy</a>.',
    'If you have a question about these terms or want to report content, write to <a href="mailto:econglobe26@gmail.com">econglobe26@gmail.com</a>.'
  ]);
}
function refreshCurrentPage(){
  const activePage=document.querySelector('.page.active');
  if(!activePage)return;
  const name=activePage.id.replace('page-','');
  if(name==='home') renderHome(currentActiveCat);
  else if(name==='write' && _writeUnlocked) renderBlocks();
  else if(name==='mystats') renderMyStats();
  else if(name==='admin') renderAdmin();
  else if(name==='profile' && currentProfileEmail) openProfile(currentProfileEmail);
}
function toggleLang(){
  _lang = _lang==='fr' ? 'en' : 'fr';
  try{ localStorage.setItem('eco_lang', _lang); }catch(e){}
  updateLangButton();
  applyTranslations();
  translateLegalPages();
  if(typeof setNavDate==='function') setNavDate();
  if(typeof renderNav==='function') renderNav();
  refreshCurrentPage();
}
