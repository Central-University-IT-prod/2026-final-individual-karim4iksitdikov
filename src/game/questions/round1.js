/**
 * Вопросы первого раунда
 * Содержит все вопросы первого раунда
 */

export const round1Questions = [
  {
    name: { ru: 'Стартапы', en: 'Startups' },
    questions: [
      {
        type: 'normal',
        question: { ru: 'Эта компания начиналась как сервис для поиска попутчиков, а теперь доставляет еду по всему миру.', en: 'This company started as a ride-sharing service and now delivers food worldwide.' },
        answer: { ru: 'Uber', en: 'Uber' }
      },
      {
        type: 'normal',
        question: { ru: 'Этот стартап предлагал сдавать жилье в аренду на воздушных матрасах, отсюда и название.', en: 'This startup offered air mattresses for rent, hence the name.' },
        answer: { ru: 'Airbnb', en: 'Airbnb' }
      },
      {
        type: 'cat',
        question: { ru: 'Эта социальная сеть начиналась как проект для студентов Гарварда.', en: 'This social network started as a project for Harvard students.' },
        answer: { ru: 'Facebook', en: 'Facebook' },
        theme: { ru: 'Социальные сети', en: 'Social Networks' }
      },
      {
        type: 'normal',
        question: { ru: 'Этот стартап позволяет отправлять деньги друзьям одной кнопкой и начинался как криптовалютная компания.', en: 'This startup lets you send money to friends with one button and started as a crypto company.' },
        answer: { ru: 'Venmo', en: 'Venmo' }
      },
      {
        type: 'normal',
        question: { ru: 'Эта компания начинала с продажи книг онлайн, а сейчас продает все.', en: 'This company started selling books online, and now sells everything.' },
        answer: { ru: 'Amazon', en: 'Amazon' }
      }
    ]
  },
  {
    name: { ru: 'Языки программирования', en: 'Programming Languages' },
    questions: [
      {
        type: 'normal',
        question: { ru: 'Этот язык назван в честь британской комедийной группы, а не пресмыкающегося.', en: 'This language is named after a British comedy group, not a reptile.' },
        answer: { ru: 'Python', en: 'Python' }
      },
      {
        type: 'auction',
        question: { ru: 'Создатель этого языка работал в компании Sun Microsystems и хотел создать платформо-независимый язык.', en: 'The creator of this language worked at Sun Microsystems and wanted to create a platform-independent language.' },
        answer: { ru: 'Java', en: 'Java' }
      },
      {
        type: 'normal',
        question: { ru: 'Этот язык был создан за 10 дней Бренданом Айком для браузера Netscape.', en: 'This language is created in 10 days by Brendan Eich for the Netscape browser.' },
        answer: { ru: 'JavaScript', en: 'JavaScript' }
      },
      {
        type: 'normal',
        question: { ru: 'Этот язык спонсируется Google и имеет талисман в виде суслика.', en: 'This language is sponsored by Google and has a gopher mascot.' },
        answer: { ru: 'Go', en: 'Go' }
      },
      {
        type: 'normal',
        question: { ru: 'Этот язык разработан Mozilla и гарантирует безопасность памяти без сборщика мусора.', en: 'This language is developed by Mozilla and guarantees memory safety without garbage collection.' },
        answer: { ru: 'Rust', en: 'Rust' }
      }
    ]
  },
  {
    name: { ru: 'Мемы', en: 'Memes' },
    questions: [
      {
        type: 'normal',
        question: { ru: 'Этот мем с собакой породы сиба-ину стал основой для криптовалюты.', en: 'This meme with a Shiba Inu dog became the basis for a cryptocurrency.' },
        answer: { ru: 'Doge', en: 'Doge' }
      },
      {
        type: 'normal',
        question: { ru: 'Фраза "Task failed successfully" стала мемом благодаря этой операционной системе.', en: 'The phrase "Task failed successfully" became a meme thanks to this OS.' },
        answer: { ru: 'Windows', en: 'Windows' }
      },
      {
        type: 'normal',
        question: { ru: 'Этот мем про человека, делающего быстрые вычисления, стал популярен в математических сообществах.', en: 'This meme about a person doing calculations became popular in math communities.' },
        answer: { ru: 'Quick Maths', en: 'Quick Maths' }
      },
      {
        type: 'cat',
        question: { ru: 'Этот мем с котом за столом стал символом недовольства едой.', en: 'This meme with a cat at a table became a symbol of dissatisfaction with food.' },
        answer: { ru: 'Woman Yelling at Cat', en: 'Woman Yelling at Cat' },
        theme: { ru: 'Интернет культура', en: 'Internet Culture' }
      },
      {
        type: 'normal',
        question: { ru: 'Фраза "Stonks" с этим персонажем стала мемом про инвестиции.', en: 'The phrase "Stonks" with this character became a meme about investing.' },
        answer: { ru: 'Meme Man', en: 'Meme Man' }
      }
    ]
  },
  {
    name: { ru: 'Боги Древнего Египта', en: 'Ancient Egyptian Gods' },
    questions: [
      {
        type: 'normal',
        question: { ru: 'Этот бог с головой сокола был богом неба и символом фараонов.', en: 'This falcon-headed god was the god of the sky and a symbol of pharaohs.' },
        answer: { ru: 'Гор', en: 'Horus' }
      },
      {
        type: 'normal',
        question: { ru: 'Этот бог мертвых изображался с головой шакала.', en: 'This god of the dead was depicted with the head of a jackal.' },
        answer: { ru: 'Анубис', en: 'Anubis' }
      },
      {
        type: 'auction',
        question: { ru: 'Этот главный бог солнца путешествовал по небу в священной ладье.', en: 'This chief sun god traveled across the sky in a sacred boat.' },
        answer: { ru: 'Ра', en: 'Ra' }
      },
      {
        type: 'normal',
        question: { ru: 'Эта богиня с головой кошки была покровительницей дома и семьи.', en: 'This cat-headed goddess was the protector of home and family.' },
        answer: { ru: 'Бастет', en: 'Bastet' }
      },
      {
        type: 'normal',
        question: { ru: 'Этот бог с головой ибиса был богом мудрости и письменности.', en: 'This ibis-headed god was the god of wisdom and writing.' },
        answer: { ru: 'Тот', en: 'Thoth' }
      }
    ]
  },
  {
    name: { ru: 'Художники', en: 'Painters' },
    questions: [
      {
        type: 'normal',
        question: { ru: 'Этот голландский художник отрезал себе ухо и написал "Звездную ночь".', en: 'This Dutch painter cut off his ear and painted "The Starry Night".' },
        answer: { ru: 'Ван Гог', en: 'Van Gogh' }
      },
      {
        type: 'normal',
        question: { ru: 'Этот испанский художник был основателем кубизма и написал "Гернику".', en: 'This Spanish painter was a founder of Cubism and painted "Guernica".' },
        answer: { ru: 'Пикассо', en: 'Picasso' }
      },
      {
        type: 'normal',
        question: { ru: 'Этот итальянский мастер эпохи Возрождения нарисовал "Мону Лизу".', en: 'This Italian Renaissance master painted the "Mona Lisa".' },
        answer: { ru: 'Леонардо да Винчи', en: 'Leonardo da Vinci' }
      },
      {
        type: 'normal',
        question: { ru: 'Этот норвежский художник написал картину "Крик".', en: 'This Norwegian painter painted "The Scream".' },
        answer: { ru: 'Мунк', en: 'Munch' }
      },
      {
        type: 'normal',
        question: { ru: 'Этот испанский сюрреалист рисовал тающие часы и имел знаменитые усы.', en: 'This Spanish surrealist painted melting clocks and had a famous mustache.' },
        answer: { ru: 'Дали', en: 'Dali' }
      }
    ]
  },
  {
    name: { ru: 'Математика', en: 'Mathematics' },
    questions: [
      {
        type: 'normal',
        question: { ru: 'Это число является основанием натуральных логарифмов и приблизительно равно 2.718.', en: 'This number is the base of natural logarithms and is approximately 2.718.' },
        answer: { ru: 'e', en: 'e' }
      },
      {
        type: 'normal',
        question: { ru: 'Эта последовательность чисел начинается так: 0, 1, 1, 2, 3, 5, 8...', en: 'This sequence of numbers starts like this: 0, 1, 1, 2, 3, 5, 8...' },
        answer: { ru: 'Фибоначчи', en: 'Fibonacci' }
      },
      {
        type: 'normal',
        question: { ru: 'Эта теорема связывает стороны прямоугольного треугольника.', en: 'This theorem relates the sides of a right triangle.' },
        answer: { ru: 'Теорема Пифагора', en: 'Pythagorean theorem' }
      },
      {
        type: 'normal',
        question: { ru: 'Это число делится только на 1 и само себя.', en: 'This number is divisible only by 1 and itself.' },
        answer: { ru: 'Простое число', en: 'Prime number' }
      },
      {
        type: 'normal',
        question: { ru: 'Этот древнегреческий математик написал "Начала" - основу геометрии.', en: 'This ancient Greek mathematician wrote "Elements" - the basis of geometry.' },
        answer: { ru: 'Евклид', en: 'Euclid' }
      }
    ]
  }
];
