// Multilingual content and application logic
(function() {
    'use strict';

    const content = {
        "fr": {
            "title": "Manifeste des Vivants pour Gaza",
            "navigation": {
                "home": "Accueil",
                "manifesto": "Manifeste",
                "charter": "Charte",
                "sponsorship": "Parrainage",
                "invocation": "Invocation",
                "testimonials": "Témoignages",
                "special-section": "Rubrique spéciale"
            },
            "whatsapp": {
                "number": "+213699974630",
                "message": "Bonjour, je souhaite en savoir plus sur le Manifeste des Vivants pour Gaza",
                "button_text": "Contactez-nous sur WhatsApp"
            },
            "testimonials": {
                "title": "Témoignages de Gaza",
                "subtitle": "Écouter les voix de ceux qui vivent la réalité",
                "description": "Cette section présente des témoignages écrits et des messages de familles gazaouies qui partagent leur quotidien et leur espoir. Ces voix authentiques nous rappellent pourquoi notre manifeste existe et pourquoi chaque action compte.",
                "testimonial_1": {
                    "title": "Message d'espoir d'une famille gazaouie",
                    "text": "Malgré tout ce que nous traversons, nous gardons espoir. Chaque geste de solidarité, chaque main tendue, nous rappelle que nous ne sommes pas seuls. Merci à tous ceux qui n'oublient pas Gaza.",
                    "author": "— Une mère de famille à Gaza"
                },
                "testimonial_2": {
                    "title": "La force de la communauté",
                    "text": "Nous puisons notre force dans l'unité et la solidarité. Même dans les moments les plus difficiles, nous partageons le peu que nous avons. C'est cela, l'esprit de Gaza.",
                    "author": "— Un père de famille à Gaza"
                },
                "testimonial_3": {
                    "title": "L'espoir des enfants",
                    "text": "Nos enfants continuent de rêver d'un avenir meilleur. Ils dessinent des maisons colorées et parlent de paix. C'est leur innocence qui nous donne la force de continuer.",
                    "author": "— Un enseignant de Gaza"
                }
            },
            "special_section": {
                "title": "Rubrique spéciale",
                "subtitle": "Contenu dédié à notre mission humanitaire",
                "description": "Cette rubrique spéciale est dédiée aux initiatives et projets qui complètent notre mission humanitaire pour Gaza et tous les opprimés.",
                "card_1": {
                    "title": "Nouveau contenu à venir",
                    "text": "Cette section sera bientôt enrichie avec du contenu spécialement adapté à notre mission. Restez connectés pour découvrir les nouvelles initiatives et les moyens d'action concrets."
                },
                "card_2": {
                    "title": "Initiatives à venir",
                    "text": "De nouveaux projets humanitaires et spirituels sont en préparation pour renforcer notre engagement envers Gaza et tous les peuples opprimés."
                },
                "card_3": {
                    "title": "Ressources additionnelles",
                    "text": "Cette rubrique accueillera prochainement des ressources additionnelles pour approfondir votre engagement et votre compréhension de notre mission."
                }
            },
            "invocation": {
                "title": "Invocation d'ouverture – Sous l'ordre de la Louange cosmique",
                "text": "Il y a, au-delà de nos querelles et de nos frontières, un ordre plus vaste, une harmonie invisible, une loi ancienne que l'univers entier semble connaître : celle de la louange, du don, de l'équilibre et de la justice.\n\nLe vent ne prend rien pour lui. L'arbre donne sans calculer. L'étoile meurt pour éclairer.\n\nEt nous, poussières conscientes, avons reçu ce souffle inouï : la capacité de choisir.\n\nAlors nous choisissons, non pas la haine, ni l'indifférence, mais la reconnaissance.\n\nNous choisissons de vivre comme si chaque battement de notre cœur était un chant silencieux de gratitude. Comme si chaque geste de justice était un écho fidèle de l'ordre cosmique.\n\nC'est à cela que nous voulons nous aligner. Et c'est ce murmure universel, cette vérité plus grande que nous, que nous invoquons au début de cette marche."
            },
            "manifesto": {
                "title": "Manifeste des Vivants pour Gaza et pour Tous les Opprimés",
                "text": "Nous, femmes et hommes éveillés à la souffrance du monde, ne pouvons plus détourner le regard. Nous voyons Gaza. Nous entendons ses cris. Nous ressentons ses privations. Et dans ce miroir de douleur, nous reconnaissons l'oppression qui sévit partout où l'humanité est trahie.\n\nCe n'est pas un manifeste politique. C'est un cri du cœur, un appel de l'âme. Il ne s'adresse pas à un parti, à une nation, à une foi. Il s'adresse à toute conscience vivante.\n\nCar la famine n'a pas de drapeau. Les bombes ne connaissent pas les versets. Et la dignité d'un enfant, qu'il soit à Gaza, au Soudan ou en Haïti, est un sanctuaire inviolable.\n\nFace à cela, nous déclarons :\n\nQue la vie humaine est sacrée, sans hiérarchie, sans privilège.\nQue la justice ne peut être sélective.\nQue la non-violence est notre arme.\nQue le témoignage sincère est notre devoir.\nQue le silence complice est une trahison.\n\nNous marchons vers Gaza, symboliquement ou réellement, non pour défier, mais pour partager la souffrance, non pour provoquer, mais pour réveiller la conscience.\n\nEt si notre pas ne suffit pas à ouvrir les frontières, qu'il ouvre au moins les cœurs."
            },
            "charter": {
                "title": "Charte d'engagement des Vivants pour Gaza",
                "engagements": [
                    "Je m'engage à la non-violence. Même face à la violence, je refuse de répondre par la haine ou la vengeance. Ma force est dans la dignité, la patience, la clarté morale.",
                    "Je m'engage à la vérité. Je témoigne avec justesse, sans exagération ni omission. Je parle pour les opprimés, pas contre les autres.",
                    "Je m'engage à l'universalité. Ce combat n'est pas seulement pour Gaza, mais pour chaque être humilié, déplacé, affamé, oublié. Là où l'injustice frappe, je tends la main.",
                    "Je m'engage à l'écoute. Même l'oppresseur a une âme. Je refuse la déshumanisation. J'espère, jusqu'au bout, qu'un cœur peut se retourner.",
                    "Je m'engage à la constance. Ce chemin est long. Il demande persévérance, humilité, et confiance. Je ne m'effondrerai pas au premier obstacle.",
                    "Je m'engage à l'exemplarité. Que ma vie soit alignée avec mes mots. Que mes gestes parlent plus fort que mes slogans. Que la lumière intérieure guide mes pas.",
                    "Je m'engage à l'espérance. Même si rien ne change aujourd'hui, je sème. Même si je ne vois pas la récolte, je crois. Et même si tout semble perdu, je choisis l'amour."
                ]
            },
            "sponsorship": {
                "title": "Programme de Parrainage Direct – Gaza",
                "subtitle": "مشروع الإغاثة العائلية في غزة",
                "objective": "Créer un lien de solidarité directe entre des personnes volontaires dans le monde et des familles gazaouies durement éprouvées par la guerre, la faim et l'abandon.",
                "beneficiaries": "Familles ayant perdu leurs proches et leurs soutiens. Elles ne disposent d'aucune aide extérieure et subissent la guerre de la faim et de la soif.",
                "method": "Un parrain ou une marraine est mis(e) en lien direct (via WhatsApp) avec une famille sélectionnée à Gaza. Ce lien permet une communication directe, humaine, fraternelle. L'objectif est de connaître leurs besoins urgents et d'apporter un soutien financier, moral et spirituel.",
                "transfer": "Les fonds sont transférés à un contact de confiance en Turquie. Ce contact les fait parvenir à un responsable du programme à Gaza, connu pour sa fiabilité et sa probité.",
                "process": "Le responsable identifie les besoins prioritaires des familles, achète les vivres et produits essentiels, prend des photos documentées des distributions, et maintient un lien régulier entre parrains/marraines et les familles.",
                "ethics": "Le lien n'est pas un lien de supériorité ou de dépendance, mais d'humanité partagée. La discrétion, la pudeur, la constance et la miséricorde sont essentielles. Toute aide financière est un acte d'adoration et de fraternité, non une obligation."
            },
            "ui": {
                "heroDescription": "Un appel universel à la conscience, à la solidarité et à la paix. Ce projet spirituel et humanitaire invite chacun à s'engager pour Gaza et tous les opprimés, dans un esprit de non-violence et de réconciliation.",
                "readManifesto": "Lire le Manifeste",
                "downloadPdf": "Télécharger PDF",
                "shareTitle": "Partager ce message",
                "contactTitle": "Rejoindre le programme de parrainage",
                "nameLabel": "Nom complet",
                "emailLabel": "Email",
                "messageLabel": "Message / Motivation",
                "messagePlaceholder": "Expliquez brièvement votre motivation à rejoindre ce programme...",
                "submitBtn": "Envoyer ma demande",
                "features": {
                    "invocation": {
                        "title": "Invocation d'ouverture",
                        "desc": "Un appel à l'harmonie cosmique et à la reconnaissance"
                    },
                    "manifesto": {
                        "title": "Manifeste",
                        "desc": "L'appel universel pour tous les opprimés"
                    },
                    "charter": {
                        "title": "Charte d'engagement",
                        "desc": "7 engagements concrets pour l'action"
                    },
                    "sponsorship": {
                        "title": "Programme de parrainage",
                        "desc": "Soutien direct aux familles de Gaza"
                    },
                    "testimonials": {
                        "title": "Témoignages",
                        "desc": "Écouter les voix de ceux qui vivent la réalité"
                    },
                    "special": {
                        "title": "Rubrique spéciale",
                        "desc": "Contenu spécialement dédié à notre mission"
                    }
                },
                "sponsorshipLabels": {
                    "objective": "Objectif", 
                    "beneficiaries": "Bénéficiaires",
                    "method": "Méthode",
                    "transfer": "Transfert",
                    "process": "Processus",
                    "ethics": "Éthique"
                }
            },
            "footer": "Ce site est un projet indépendant à but humanitaire. Aucun cookie ni partage de données personnelles. Que la paix vous accompagne.",
            "notifications": {
                "pdfMessage": "Le PDF sera bientôt disponible au téléchargement.",
                "formMessage": "Merci pour votre intérêt. Nous vous contacterons bientôt."
            }
        },
        "en": {
            "title": "Manifesto of the Living for Gaza",
            "navigation": {
                "home": "Home",
                "manifesto": "Manifesto",
                "charter": "Charter",
                "sponsorship": "Sponsorship",
                "invocation": "Invocation",
                "testimonials": "Testimonials",
                "special-section": "Special Section"
            },
            "whatsapp": {
                "number": "+213699974630",
                "message": "Hello, I would like to know more about the Manifesto of the Living for Gaza",
                "button_text": "Contact us on WhatsApp"
            },
            "testimonials": {
                "title": "Testimonials from Gaza",
                "subtitle": "Listening to the voices of those living the reality",
                "description": "This section presents written testimonials and messages from Gazan families sharing their daily lives and hope. These authentic voices remind us why our manifesto exists and why every action matters.",
                "testimonial_1": {
                    "title": "Message of hope from a Gazan family",
                    "text": "Despite everything we're going through, we keep hope alive. Every gesture of solidarity, every extended hand, reminds us that we are not alone. Thank you to all who don't forget Gaza.",
                    "author": "— A mother from Gaza"
                },
                "testimonial_2": {
                    "title": "The strength of community",
                    "text": "We draw our strength from unity and solidarity. Even in the most difficult moments, we share what little we have. This is the spirit of Gaza.",
                    "author": "— A father from Gaza"
                },
                "testimonial_3": {
                    "title": "Children's hope",
                    "text": "Our children continue to dream of a better future. They draw colorful houses and talk about peace. It's their innocence that gives us the strength to continue.",
                    "author": "— A teacher from Gaza"
                }
            },
            "special_section": {
                "title": "Special Section",
                "subtitle": "Content dedicated to our humanitarian mission",
                "description": "This special section is dedicated to initiatives and projects that complement our humanitarian mission for Gaza and all the oppressed.",
                "card_1": {
                    "title": "New content coming soon",
                    "text": "This section will soon be enriched with content specially adapted to our mission. Stay connected to discover new initiatives and concrete means of action."
                },
                "card_2": {
                    "title": "Upcoming initiatives",
                    "text": "New humanitarian and spiritual projects are being prepared to strengthen our commitment to Gaza and all oppressed peoples."
                },
                "card_3": {
                    "title": "Additional resources",
                    "text": "This section will soon welcome additional resources to deepen your engagement and understanding of our mission."
                }
            },
            "invocation": {
                "title": "Opening Invocation – Under the Order of Cosmic Praise",
                "text": "There is, beyond our quarrels and our borders, a vaster order, an invisible harmony, an ancient law that the entire universe seems to know: that of praise, giving, balance and justice.\n\nThe wind takes nothing for itself. The tree gives without calculating. The star dies to illuminate.\n\nAnd we, conscious dust, have received this incredible breath: the capacity to choose.\n\nSo we choose, not hatred, nor indifference, but recognition.\n\nWe choose to live as if each beat of our heart were a silent song of gratitude. As if each gesture of justice were a faithful echo of the cosmic order.\n\nThis is what we want to align with. And it is this universal murmur, this truth greater than us, that we invoke at the beginning of this march."
            },
            "manifesto": {
                "title": "Manifesto of the Living for Gaza and for All the Oppressed",
                "text": "We, women and men awakened to the suffering of the world, can no longer look away. We see Gaza. We hear its cries. We feel its deprivations. And in this mirror of pain, we recognize the oppression that prevails wherever humanity is betrayed.\n\nThis is not a political manifesto. It is a cry from the heart, a call from the soul. It does not address a party, a nation, a faith. It addresses every living conscience.\n\nFor famine has no flag. Bombs do not know verses. And the dignity of a child, whether in Gaza, Sudan or Haiti, is an inviolable sanctuary.\n\nFaced with this, we declare:\n\nThat human life is sacred, without hierarchy, without privilege.\nThat justice cannot be selective.\nThat non-violence is our weapon.\nThat sincere testimony is our duty.\nThat complicit silence is a betrayal.\n\nWe march towards Gaza, symbolically or really, not to defy, but to share the suffering, not to provoke, but to awaken conscience.\n\nAnd if our step is not enough to open borders, may it at least open hearts."
            },
            "charter": {
                "title": "Charter of Commitment of the Living for Gaza",
                "engagements": [
                    "I commit to non-violence. Even in the face of violence, I refuse to respond with hatred or revenge. My strength is in dignity, patience, moral clarity.",
                    "I commit to truth. I testify with accuracy, without exaggeration or omission. I speak for the oppressed, not against others.",
                    "I commit to universality. This struggle is not only for Gaza, but for every humiliated, displaced, starved, forgotten being. Where injustice strikes, I extend my hand.",
                    "I commit to listening. Even the oppressor has a soul. I refuse dehumanization. I hope, until the end, that a heart can turn around.",
                    "I commit to constancy. This path is long. It requires perseverance, humility, and trust. I will not collapse at the first obstacle.",
                    "I commit to exemplarity. May my life be aligned with my words. May my gestures speak louder than my slogans. May inner light guide my steps.",
                    "I commit to hope. Even if nothing changes today, I sow. Even if I don't see the harvest, I believe. And even if everything seems lost, I choose love."
                ]
            },
            "sponsorship": {
                "title": "Direct Sponsorship Program – Gaza",
                "subtitle": "مشروع الإغاثة العائلية في غزة",
                "objective": "Create a direct solidarity link between volunteers worldwide and Gazan families severely affected by war, hunger and abandonment.",
                "beneficiaries": "Families who have lost their loved ones and supporters. They have no external aid and suffer from the war of hunger and thirst.",
                "method": "A sponsor is put in direct contact (via WhatsApp) with a selected family in Gaza. This link allows direct, human, fraternal communication. The objective is to know their urgent needs and provide financial, moral and spiritual support.",
                "transfer": "Funds are transferred to a trusted contact in Turkey. This contact forwards them to a program manager in Gaza, known for reliability and integrity.",
                "process": "The manager identifies priority family needs, purchases food and essential products, takes documented photos of distributions, and maintains regular contact between sponsors and families.",
                "ethics": "The link is not one of superiority or dependence, but of shared humanity. Discretion, modesty, constancy and mercy are essential. Any financial aid is an act of worship and fraternity, not an obligation."
            },
            "ui": {
                "heroDescription": "A universal call to conscience, solidarity and peace. This spiritual and humanitarian project invites everyone to engage for Gaza and all the oppressed, in a spirit of non-violence and reconciliation.",
                "readManifesto": "Read the Manifesto",
                "downloadPdf": "Download PDF",
                "shareTitle": "Share this message",
                "contactTitle": "Join the sponsorship program",
                "nameLabel": "Full name",
                "emailLabel": "Email",
                "messageLabel": "Message / Motivation",
                "messagePlaceholder": "Briefly explain your motivation to join this program...",
                "submitBtn": "Send my request",
                "features": {
                    "invocation": {
                        "title": "Opening invocation",
                        "desc": "A call to cosmic harmony and recognition"
                    },
                    "manifesto": {
                        "title": "Manifesto",
                        "desc": "The universal call for all the oppressed"
                    },
                    "charter": {
                        "title": "Charter of commitment",
                        "desc": "7 concrete commitments for action"
                    },
                    "sponsorship": {
                        "title": "Sponsorship program",
                        "desc": "Direct support to families in Gaza"
                    },
                    "testimonials": {
                        "title": "Testimonials",
                        "desc": "Listening to the voices of those living the reality"
                    },
                    "special": {
                        "title": "Special Section",
                        "desc": "Content specially dedicated to our mission"
                    }
                },
                "sponsorshipLabels": {
                    "objective": "Objective",
                    "beneficiaries": "Beneficiaries",
                    "method": "Method",
                    "transfer": "Transfer",
                    "process": "Process",
                    "ethics": "Ethics"
                }
            },
            "footer": "This site is an independent humanitarian project. No cookies or personal data sharing. May peace be with you.",
            "notifications": {
                "pdfMessage": "The PDF will be available for download soon.",
                "formMessage": "Thank you for your interest. We will contact you soon."
            }
        },
        "ar": {
            "title": "بيان الأحياء من أجل غزة",
            "navigation": {
                "home": "الرئيسية",
                "manifesto": "البيان",
                "charter": "الميثاق",
                "sponsorship": "الكفالة",
                "invocation": "الدعاء",
                "testimonials": "الشهادات",
                "special-section": "القسم الخاص"
            },
            "whatsapp": {
                "number": "+213699974630",
                "message": "السلام عليكم، أود معرفة المزيد عن بيان الأحياء من أجل غزة",
                "button_text": "تواصل معنا عبر واتساب"
            },
            "testimonials": {
                "title": "شهادات من غزة",
                "subtitle": "الاستماع لأصوات من يعيشون الواقع",
                "description": "يقدم هذا القسم شهادات مكتوبة ورسائل من عائلات غزاوية تشارك حياتها اليومية وأملها. هذه الأصوات الأصيلة تذكرنا لماذا يوجد بياننا ولماذا كل عمل مهم.",
                "testimonial_1": {
                    "title": "رسالة أمل من عائلة غزاوية",
                    "text": "رغم كل ما نمر به، نحتفظ بالأمل. كل بادرة تضامن، كل يد ممدودة، تذكرنا أننا لسنا وحدنا. شكراً لكل من لا ينسى غزة.",
                    "author": "— أم من غزة"
                },
                "testimonial_2": {
                    "title": "قوة المجتمع",
                    "text": "نستمد قوتنا من الوحدة والتضامن. حتى في أصعب اللحظات، نتقاسم القليل الذي لدينا. هذه هي روح غزة.",
                    "author": "— أب من غزة"
                },
                "testimonial_3": {
                    "title": "أمل الأطفال",
                    "text": "أطفالنا يستمرون في الحلم بمستقبل أفضل. يرسمون بيوتاً ملونة ويتحدثون عن السلام. براءتهم تعطينا القوة للاستمرار.",
                    "author": "— معلم من غزة"
                }
            },
            "special_section": {
                "title": "القسم الخاص",
                "subtitle": "محتوى مخصص لمهمتنا الإنسانية",
                "description": "هذا القسم الخاص مخصص للمبادرات والمشاريع التي تكمل مهمتنا الإنسانية لغزة وجميع المظلومين.",
                "card_1": {
                    "title": "محتوى جديد قادم",
                    "text": "سيتم إثراء هذا القسم قريباً بمحتوى مكيف خصيصاً لمهمتنا. ابقوا متصلين لاكتشاف المبادرات الجديدة ووسائل العمل الملموسة."
                },
                "card_2": {
                    "title": "مبادرات قادمة",
                    "text": "مشاريع إنسانية وروحية جديدة قيد الإعداد لتعزيز التزامنا تجاه غزة وجميع الشعوب المظلومة."
                },
                "card_3": {
                    "title": "موارد إضافية",
                    "text": "سيستضيف هذا القسم قريباً موارد إضافية لتعميق مشاركتكم وفهمكم لمهمتنا."
                }
            },
            "invocation": {
                "title": "دعاء الافتتاح - تحت نظام التسبيح الكوني",
                "text": "هناك، وراء خلافاتنا وحدودنا، نظام أوسع، انسجام خفي، قانون قديم يبدو أن الكون كله يعرفه: قانون التسبيح والعطاء والتوازن والعدالة.\n\nالريح لا تأخذ شيئاً لنفسها. الشجرة تعطي بلا حساب. النجم يموت ليضيء.\n\nونحن، ذرات واعية، تلقينا هذا النفس المعجز: القدرة على الاختيار.\n\nفنختار، ليس الكراهية ولا اللامبالاة، بل الامتنان.\n\nنختار أن نعيش كأن كل نبضة من قلوبنا أنشودة صامتة من الشكر. كأن كل عمل عدالة صدى أمين للنظام الكوني.\n\nهذا ما نريد أن نتماشى معه. وهذا الهمس الكوني، هذه الحقيقة الأكبر منا، هو ما ندعوه في بداية هذه المسيرة."
            },
            "manifesto": {
                "title": "بيان الأحياء من أجل غزة ومن أجل جميع المظلومين",
                "text": "نحن، النساء والرجال المتيقظون لمعاناة العالم، لا يمكننا أن نصرف النظر بعد الآن. نحن نرى غزة. نسمع صرخاتها. نشعر بحرمانها. وفي هذه المرآة من الألم، نتعرف على القهر الذي يسود حيثما تُخان الإنسانية.\n\nهذا ليس بياناً سياسياً. إنه صرخة من القلب، نداء من الروح. لا يخاطب حزباً أو أمة أو إيماناً. يخاطب كل ضمير حي.\n\nلأن المجاعة لا علم لها. القنابل لا تعرف الآيات. وكرامة الطفل، سواء كان في غزة أو السودان أو هايتي، هي محراب لا يُنتهك.\n\nأمام هذا، نعلن:\n\nأن الحياة الإنسانية مقدسة، بلا تراتبية، بلا امتياز.\nأن العدالة لا يمكن أن تكون انتقائية.\nأن اللاعنف هو سلاحنا.\nأن الشهادة الصادقة واجبنا.\nأن الصمت المتواطئ خيانة.\n\nنسير نحو غزة، رمزياً أو حقيقياً، لا للتحدي، بل لمشاطرة المعاناة، لا للاستفزاز، بل لإيقاظ الضمير.\n\nوإذا لم تكف خطواتنا لفتح الحدود، فلتفتح على الأقل القلوب."
            },
            "charter": {
                "title": "ميثاق التزام الأحياء من أجل غزة",
                "engagements": [
                    "ألتزم باللاعنف. حتى في مواجهة العنف، أرفض الرد بالكراهية أو الانتقام. قوتي في الكرامة والصبر والوضوح الأخلاقي.",
                    "ألتزم بالحقيقة. أشهد بدقة، بلا مبالغة ولا إغفال. أتكلم من أجل المظلومين، لا ضد الآخرين.",
                    "ألتزم بالعالمية. هذا النضال ليس فقط من أجل غزة، بل من أجل كل مُهان ومُهجَّر وجائع ومنسي. حيث يضرب الظلم، أمد يدي.",
                    "ألتزم بالاستماع. حتى الظالم له روح. أرفض نزع الإنسانية. أرجو، حتى النهاية، أن يتحول قلب.",
                    "ألتزم بالثبات. هذا الطريق طويل. يتطلب المثابرة والتواضع والثقة. لن أنهار عند أول عائق.",
                    "ألتزم بالقدوة. ليكن عيشي متماشياً مع كلماتي. لتتكلم أفعالي أعلى من شعاراتي. ليرشد النور الداخلي خطواتي.",
                    "ألتزم بالأمل. حتى لو لم يتغير شيء اليوم، أزرع. حتى لو لم أر الحصاد، أؤمن. وحتى لو بدا كل شيء ضائعاً، أختار الحب."
                ]
            },
            "sponsorship": {
                "title": "برنامج الكفالة المباشرة - غزة",
                "subtitle": "مشروع الإغاثة العائلية في غزة",
                "objective": "خلق رابط تضامن مباشر بين المتطوعين حول العالم والعائلات الغزاوية المتضررة بشدة من الحرب والجوع والهجران.",
                "beneficiaries": "العائلات التي فقدت أحباءها ومعيليها. ليس لديها أي مساعدة خارجية وتعاني من حرب الجوع والعطش.",
                "method": "يتم وضع راعٍ في اتصال مباشر (عبر واتساب) مع عائلة مختارة في غزة. هذا الرابط يسمح بتواصل مباشر وإنساني وأخوي. الهدف معرفة احتياجاتهم العاجلة وتقديم الدعم المالي والمعنوي والروحي.",
                "transfer": "يتم تحويل الأموال إلى جهة اتصال موثوقة في تركيا. هذه الجهة تحولها إلى مسؤول البرنامج في غزة، المعروف بالموثوقية والنزاهة.",
                "process": "يحدد المسؤول احتياجات العائلات الأولوية، ويشتري الطعام والمنتجات الأساسية، ويلتقط صوراً موثقة للتوزيعات، ويحافظ على اتصال منتظم بين الرعاة والعائلات.",
                "ethics": "الرابط ليس رابط تفوق أو تبعية، بل إنسانية مشتركة. الكتمان والتواضع والثبات والرحمة ضرورية. أي مساعدة مالية عمل عبادة وأخوة، وليس التزاماً."
            },
            "ui": {
                "heroDescription": "دعوة عالمية للضمير والتضامن والسلام. هذا المشروع الروحي والإنساني يدعو الجميع للالتزام من أجل غزة وجميع المظلومين، في روح من اللاعنف والمصالحة.",
                "readManifesto": "اقرأ البيان",
                "downloadPdf": "تحميل PDF",
                "shareTitle": "شارك هذه الرسالة",
                "contactTitle": "انضم إلى برنامج الكفالة",
                "nameLabel": "الاسم الكامل",
                "emailLabel": "البريد الإلكتروني",
                "messageLabel": "الرسالة / الدافع",
                "messagePlaceholder": "اشرح باختصار دافعك للانضمام إلى هذا البرنامج...",
                "submitBtn": "أرسل طلبي",
                "features": {
                    "invocation": {
                        "title": "دعاء الافتتاح",
                        "desc": "دعوة للانسجام الكوني والامتنان"
                    },
                    "manifesto": {
                        "title": "البيان",
                        "desc": "النداء العالمي لجميع المظلومين"
                    },
                    "charter": {
                        "title": "ميثاق الالتزام",
                        "desc": "7 التزامات ملموسة للعمل"
                    },
                    "sponsorship": {
                        "title": "برنامج الكفالة",
                        "desc": "دعم مباشر للعائلات في غزة"
                    },
                    "testimonials": {
                        "title": "الشهادات",
                        "desc": "الاستماع لأصوات من يعيشون الواقع"
                    },
                    "special": {
                        "title": "القسم الخاص",
                        "desc": "محتوى مخصص خصيصاً لمهمتنا"
                    }
                },
                "sponsorshipLabels": {
                    "objective": "الهدف",
                    "beneficiaries": "المستفيدون",
                    "method": "الطريقة",
                    "transfer": "التحويل",
                    "process": "العملية",
                    "ethics": "الأخلاقيات"
                }
            },
            "footer": "هذا الموقع مشروع إنساني مستقل. لا ملفات تعريف ارتباط ولا مشاركة بيانات شخصية. عليكم السلام.",
            "notifications": {
                "pdfMessage": "سيكون ملف PDF متاحاً للتحميل قريباً.",
                "formMessage": "شكراً لاهتمامكم. سنتواصل معكم قريباً."
            }
        }
    };

    class MultilingualApp {
        constructor() {
            this.currentLanguage = this.detectLanguage();
            this.content = content;
            this.init();
        }

        detectLanguage() {
            const browserLang = navigator.language ? navigator.language.substring(0, 2) : 'fr';
            if (content[browserLang]) {
                return browserLang;
            } else if (browserLang === 'ar' || browserLang.includes('ar')) {
                return 'ar';
            } else {
                return 'fr';
            }
        }

        init() {
            try {
                this.bindEvents();
                this.updateContent();
                this.updateWhatsAppButton();
                this.showSection('home');
                console.log('App initialized successfully');
            } catch (error) {
                console.error('Error initializing app:', error);
            }
        }

        bindEvents() {
            try {
                // Language selector with improved error handling
                const languageButtons = document.querySelectorAll('.language-btn');
                languageButtons.forEach(btn => {
                    if (btn) {
                        btn.addEventListener('click', (e) => {
                            e.preventDefault();
                            e.stopPropagation();
                            const lang = e.target.getAttribute('data-lang');
                            if (lang) {
                                this.changeLanguage(lang);
                            }
                        });
                    }
                });

                // Navigation items with improved event binding
                const navItems = document.querySelectorAll('.nav__item');
                navItems.forEach(item => {
                    if (item) {
                        item.addEventListener('click', (e) => {
                            e.preventDefault();
                            e.stopPropagation();
                            const section = e.currentTarget.getAttribute('data-section');
                            if (section) {
                                this.showSection(section);
                            }
                        });
                    }
                });

                // Feature cards navigation
                const featureCards = document.querySelectorAll('.feature-card[data-section]');
                featureCards.forEach(card => {
                    if (card) {
                        card.addEventListener('click', (e) => {
                            e.preventDefault();
                            e.stopPropagation();
                            const section = e.currentTarget.getAttribute('data-section');
                            if (section) {
                                this.showSection(section);
                            }
                        });
                    }
                });

                // Hero button to manifesto - multiple selectors for robustness
                const readManifestoButtons = document.querySelectorAll('[data-section="manifesto"], #read-manifesto');
                readManifestoButtons.forEach(btn => {
                    if (btn) {
                        btn.addEventListener('click', (e) => {
                            e.preventDefault();
                            e.stopPropagation();
                            this.showSection('manifesto');
                        });
                    }
                });

                // Share buttons
                const shareButtons = document.querySelectorAll('.share-btn');
                shareButtons.forEach(btn => {
                    if (btn) {
                        btn.addEventListener('click', (e) => {
                            e.preventDefault();
                            e.stopPropagation();
                            const platform = e.target.getAttribute('data-platform');
                            if (platform) {
                                this.shareContent(platform);
                            }
                        });
                    }
                });

                // Download PDF
                const downloadBtn = document.getElementById('download-pdf');
                if (downloadBtn) {
                    downloadBtn.addEventListener('click', (e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        this.downloadPDF();
                    });
                }

                // Contact form
                const form = document.getElementById('sponsorship-form');
                if (form) {
                    form.addEventListener('submit', (e) => {
                        this.handleFormSubmission(e);
                    });
                }

                console.log('Events bound successfully');
            } catch (error) {
                console.error('Error binding events:', error);
            }
        }

        changeLanguage(lang) {
            try {
                if (!content[lang]) {
                    console.warn('Language not found:', lang);
                    return;
                }
                
                this.currentLanguage = lang;
                
                // Update language buttons
                const languageButtons = document.querySelectorAll('.language-btn');
                languageButtons.forEach(btn => {
                    if (btn) {
                        const isActive = btn.getAttribute('data-lang') === lang;
                        btn.classList.toggle('active', isActive);
                    }
                });

                // Update HTML attributes
                const html = document.documentElement;
                if (html) {
                    html.setAttribute('lang', lang);
                    html.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');
                }

                this.updateContent();
                this.updateWhatsAppButton();
                
                console.log('Language changed to:', lang);
            } catch (error) {
                console.error('Error changing language:', error);
            }
        }

        updateContent() {
            try {
                const currentContent = content[this.currentLanguage];
                if (!currentContent) {
                    console.error('Current content not found for language:', this.currentLanguage);
                    return;
                }
                
                // Helper function to safely update element
                const updateElement = (id, value) => {
                    const element = document.getElementById(id);
                    if (element && value !== undefined && value !== null) {
                        element.textContent = value;
                    }
                };

                // Update title and headers
                document.title = currentContent.title;
                updateElement('site-title', currentContent.title);
                updateElement('hero-title', currentContent.title);

                // Update navigation
                const navItems = document.querySelectorAll('.nav__item');
                navItems.forEach(item => {
                    if (item) {
                        const section = item.getAttribute('data-section');
                        if (section && currentContent.navigation && currentContent.navigation[section]) {
                            item.textContent = currentContent.navigation[section];
                        }
                    }
                });

                // Update hero section
                updateElement('hero-description', currentContent.ui?.heroDescription);
                updateElement('read-manifesto', currentContent.ui?.readManifesto);
                updateElement('download-pdf', currentContent.ui?.downloadPdf);

                // Update feature cards
                if (currentContent.ui?.features) {
                    Object.keys(currentContent.ui.features).forEach(key => {
                        const feature = currentContent.ui.features[key];
                        updateElement(`feature-${key}-title`, feature.title);
                        updateElement(`feature-${key}-desc`, feature.desc);
                    });
                }

                // Update section content
                updateElement('invocation-title', currentContent.invocation?.title);
                updateElement('invocation-text', currentContent.invocation?.text);
                updateElement('manifesto-title', currentContent.manifesto?.title);
                updateElement('manifesto-text', currentContent.manifesto?.text);
                updateElement('charter-title', currentContent.charter?.title);

                // Update charter engagements
                const charterContainer = document.getElementById('charter-engagements');
                if (charterContainer && currentContent.charter?.engagements) {
                    charterContainer.innerHTML = '';
                    currentContent.charter.engagements.forEach((engagement, index) => {
                        const div = document.createElement('div');
                        div.className = 'engagement';
                        div.innerHTML = `
                            <div class="engagement__number">${index + 1}</div>
                            <div class="engagement__text">${engagement}</div>
                        `;
                        charterContainer.appendChild(div);
                    });
                }

                // Update sponsorship section
                updateElement('sponsorship-title', currentContent.sponsorship?.title);
                updateElement('sponsorship-subtitle', currentContent.sponsorship?.subtitle);
                
                if (currentContent.ui?.sponsorshipLabels) {
                    Object.keys(currentContent.ui.sponsorshipLabels).forEach(key => {
                        updateElement(`${key}-title`, currentContent.ui.sponsorshipLabels[key]);
                        updateElement(`${key}-text`, currentContent.sponsorship?.[key]);
                    });
                }

                // Update testimonials section
                updateElement('testimonials-title', currentContent.testimonials?.title);
                updateElement('testimonials-subtitle', currentContent.testimonials?.subtitle);
                updateElement('testimonials-description', currentContent.testimonials?.description);
                
                // Update individual testimonials
                for (let i = 1; i <= 3; i++) {
                    const testimonial = currentContent.testimonials?.[`testimonial_${i}`];
                    if (testimonial) {
                        updateElement(`testimonial-${i}-title`, testimonial.title);
                        updateElement(`testimonial-${i}-text`, testimonial.text);
                        updateElement(`testimonial-${i}-author`, testimonial.author);
                    }
                }

                // Update special section
                updateElement('special-section-title', currentContent.special_section?.title);
                updateElement('special-section-subtitle', currentContent.special_section?.subtitle);
                updateElement('special-description', currentContent.special_section?.description);
                
                for (let i = 1; i <= 3; i++) {
                    const card = currentContent.special_section?.[`card_${i}`];
                    if (card) {
                        updateElement(`special-card-${i}-title`, card.title);
                        updateElement(`special-card-${i}-text`, card.text);
                    }
                }

                // Update form elements
                updateElement('contact-title', currentContent.ui?.contactTitle);
                updateElement('name-label', currentContent.ui?.nameLabel);
                updateElement('email-label', currentContent.ui?.emailLabel);
                updateElement('message-label', currentContent.ui?.messageLabel);
                updateElement('submit-btn', currentContent.ui?.submitBtn);
                
                const messageField = document.getElementById('message');
                if (messageField && currentContent.ui?.messagePlaceholder) {
                    messageField.placeholder = currentContent.ui.messagePlaceholder;
                }

                // Update share titles
                const shareTitles = document.querySelectorAll('[id$="-share-title"], #share-title');
                shareTitles.forEach(el => {
                    if (el && currentContent.ui?.shareTitle) {
                        el.textContent = currentContent.ui.shareTitle;
                    }
                });

                // Update footer
                updateElement('footer-text', currentContent.footer);

                console.log('Content updated successfully');
            } catch (error) {
                console.error('Error updating content:', error);
            }
        }

        updateWhatsAppButton() {
            try {
                const currentContent = content[this.currentLanguage];
                const whatsappBtn = document.getElementById('whatsapp-btn');
                if (whatsappBtn && currentContent.whatsapp) {
                    const message = encodeURIComponent(currentContent.whatsapp.message);
                    whatsappBtn.href = `https://wa.me/213699974630?text=${message}`;
                    whatsappBtn.title = currentContent.whatsapp.button_text;
                }
            } catch (error) {
                console.error('Error updating WhatsApp button:', error);
            }
        }

        showSection(sectionId) {
            try {
                // Hide all sections
                const sections = document.querySelectorAll('.section');
                sections.forEach(section => {
                    if (section) {
                        section.classList.remove('active');
                    }
                });

                // Show target section
                const targetSection = document.getElementById(sectionId);
                if (targetSection) {
                    targetSection.classList.add('active');
                } else {
                    console.warn('Section not found:', sectionId);
                }

                // Update navigation
                const navItems = document.querySelectorAll('.nav__item');
                navItems.forEach(item => {
                    if (item) {
                        const isActive = item.getAttribute('data-section') === sectionId;
                        item.classList.toggle('active', isActive);
                    }
                });

                // Scroll to top
                if (window.scrollTo) {
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                }

                console.log('Section shown:', sectionId);
            } catch (error) {
                console.error('Error showing section:', error);
            }
        }

        shareContent(platform) {
            try {
                const title = content[this.currentLanguage]?.title || 'Manifesto of the Living for Gaza';
                const url = window.location.href;
                const text = encodeURIComponent(title);
                
                let shareUrl;
                switch (platform) {
                    case 'twitter':
                        shareUrl = `https://twitter.com/intent/tweet?text=${text}&url=${encodeURIComponent(url)}`;
                        break;
                    case 'facebook':
                        shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`;
                        break;
                    case 'whatsapp':
                        shareUrl = `https://wa.me/?text=${text}%20${encodeURIComponent(url)}`;
                        break;
                    default:
                        console.warn('Unknown platform:', platform);
                        return;
                }
                
                if (shareUrl && window.open) {
                    window.open(shareUrl, '_blank', 'width=600,height=400');
                }
            } catch (error) {
                console.error('Error sharing content:', error);
            }
        }

        downloadPDF() {
            try {
                const message = content[this.currentLanguage]?.notifications?.pdfMessage || 'PDF will be available soon.';
                this.showNotification(message);
            } catch (error) {
                console.error('Error downloading PDF:', error);
            }
        }

        handleFormSubmission(e) {
            try {
                e.preventDefault();
                
                const message = content[this.currentLanguage]?.notifications?.formMessage || 'Thank you for your interest.';
                this.showNotification(message);
                
                if (e.target && e.target.reset) {
                    e.target.reset();
                }
            } catch (error) {
                console.error('Error handling form submission:', error);
            }
        }

        showNotification(message) {
            try {
                // Remove any existing notifications
                const existingNotifications = document.querySelectorAll('.notification');
                existingNotifications.forEach(n => {
                    if (n && n.parentNode) {
                        n.parentNode.removeChild(n);
                    }
                });

                const notification = document.createElement('div');
                notification.className = 'notification';
                notification.textContent = message;

                document.body.appendChild(notification);

                // Animate in
                setTimeout(() => {
                    notification.classList.add('show');
                }, 100);

                // Remove after 4 seconds
                setTimeout(() => {
                    if (notification.classList) {
                        notification.classList.remove('show');
                    }
                    setTimeout(() => {
                        if (notification.parentNode) {
                            notification.parentNode.removeChild(notification);
                        }
                    }, 300);
                }, 4000);
            } catch (error) {
                console.error('Error showing notification:', error);
            }
        }
    }

    // Initialize when DOM is ready with better error handling
    document.addEventListener('DOMContentLoaded', () => {
        try {
            window.manifestoApp = new MultilingualApp();
            console.log('Manifesto app loaded successfully');
        } catch (error) {
            console.error('Error initializing Manifesto app:', error);
        }
    });

    // Fallback initialization in case DOMContentLoaded already fired
    if (document.readyState === 'loading') {
        // DOMContentLoaded has not fired yet
    } else {
        // DOM is already ready
        try {
            window.manifestoApp = new MultilingualApp();
            console.log('Manifesto app loaded successfully (fallback)');
        } catch (error) {
            console.error('Error initializing Manifesto app (fallback):', error);
        }
    }

})();