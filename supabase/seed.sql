-- Existing content. Run once, after schema.sql. Safe to run again:
-- rows that already exist are left alone.

insert into public.categories (slug, name, description) values
('marriage', 'Marriage', 'Articles about marriage, family and building healthy Christian homes.'),
('family', 'Family', 'About the Family'),
('mentorship', 'Mentorship', 'Mentorship'),
('prayer', 'Prayer', '')
on conflict (slug) do nothing;

insert into public.series (slug, title, description) values
('enter-the-ark-come-into-christ', 'Enter the Ark — Come Into Christ', ''),
('ending-of-the-month', 'Ending of the Month', '')
on conflict (slug) do nothing;

insert into public.posts (slug, title, excerpt, body, image, youtube_url, categories, series, series_order, featured, status, published_at, seo_title, seo_description) values
('guiding-the-younger-generation', 'Guiding the Younger Generation', '', 'Contrary to popular belief, Lorem Ipsum is not simply random text. It has roots in a piece of classical Latin literature from 45 BC, making it over 2000 years old. Richard McClintock, a Latin professor at Hampden-Sydney College in Virginia, looked up one of the more obscure Latin words, consectetur, from a Lorem Ipsum passage, and going through the cites of the word in classical literature, discovered the undoubtable source. Lorem Ipsum comes from sections 1.10.32 and 1.10.33 of "de Finibus Bonorum et Malorum" (The Extremes of Good and Evil) by Cicero, written in 45 BC. This book is a treatise on the theory of ethics, very popular during the Renaissance. The first line of Lorem Ipsum, "Lorem ipsum dolor sit amet..", comes from a line in section 1.10.32.', '{"src": "/images/posts/4e77bf2f4d58f6070bf19bbae1940cb2.jpg", "width": 682, "height": 1024}'::jsonb, '', array['prayer']::text[], null, null, false, 'draft', '2026-09-19T11:43:29Z', '', ''),
('understanding-forgiveness', 'Understanding Forgiveness', '', 'It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum is that it has a more-or-less normal distribution of letters, as opposed to using ''Content here, content here'', making it look like readable English. Many desktop publishing packages and web page editors now use Lorem Ipsum as their default model text, and a search for ''lorem ipsum'' will uncover many web sites still in their infancy. Various versions have evolved over the years, sometimes by accident, sometimes on purpose (injected humour and the like)', '{"src": "/images/posts/abf441a90948d851ed4682e8465cd6c7.jpg", "width": 736, "height": 736}'::jsonb, '', array['marriage']::text[], null, null, false, 'draft', '2026-09-19T11:42:26Z', '', ''),
('building-strong-christian-homes', 'Building Strong Christian Homes', '', '**Lorem Ipsum** is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry''s standard dummy text ever since 1966, when designers at Letraset and James Mosley, the librarian at St Bride Printing Library in London, took a 1914 Cicero translation and scrambled it to make dummy text for Letraset''s Body Type sheets. It has survived not only many decades, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised thanks to these sheets and more recently with desktop publishing software like Aldus PageMaker and Microsoft Word including versions of Lorem Ipsum.', '{"src": "/images/posts/107f84b10d36383ebc6bb33cf61db817.jpg", "width": 898, "height": 1600}'::jsonb, '', array['family']::text[], null, null, false, 'draft', '2026-09-19T11:41:14Z', '', ''),
('god', 'God', '', 'This is a test Youtube video', null, 'https://youtu.be/DKT6m_8vCkA', array['marriage']::text[], null, null, true, 'draft', '2026-09-19T11:39:48Z', '', ''),
('5-days-to-go-the-remaining-days-of-my-life-journey', '5 DAYS TO GO THE REMAINING DAYS OF MY LIFE JOURNEY', 'Journeying Into a New Season', 'Father, thank You for bringing me to another beautiful Friday.

Five days to go.

I pause again—not to fear the passing of time, but to appreciate the gift of time.

Every day behind me is a testimony that Your mercy has carried me.

Every day ahead is another opportunity to know You more, become more like Jesus, love more deeply, serve more faithfully and touch lives intentionally.

Lord, I don''t know how many days remain in my earthly journey.

But I know that my times are in Your hands.

Therefore, I surrender my future to You.

I surrender the things I cannot control.
I surrender the questions I cannot answer.
I surrender the people I cannot change.
I surrender the doors I cannot open.
I surrender the outcomes I cannot determine.

Teach me to trust You with tomorrow while faithfully living today.

Father, help me not to spend the remaining days of my life trying to prove myself.

I don''t need to win every argument.

I don''t need everyone to understand me.

I don''t need to answer every accusation.

I don''t need to compare my journey with another person''s journey.

I simply want to remain in You and fulfil what You have placed in my hands.

Give me wisdom to know what deserves my attention and what should be released.

Give me discernment to recognize Your answers when they come differently from what I expected.

Give me courage to walk through the doors You open.

Give me patience when You say, “Wait.”

Give me humility when You say, “Change.”

Give me strength when You say, “Keep going.”

Lord, let my remaining days be useful days.

Let me notice people.

Let me listen.

Let me encourage.

Let me pray.

Let me teach.

Let me counsel.

Let me visit.

Let me make the call.

Let me care—not only with money, but with presence, compassion, time and genuine love.

There are people hurting who need someone to see them.

There are children who need care.

There are parents who need encouragement.

There are marriages that need wisdom.

There are young people who need direction.

There are wounded people who need to discover that their pain does not have to become the source of somebody else''s pain.

Father, make me sensitive to the people You want me to touch.

But keep me wise enough to understand that I am not their saviour.

You are.

Use me as a vessel, not as a replacement for You.

And Father, as I enter another year, let me become less concerned about how many people know me and more concerned about how many lives I have genuinely helped.

Let my legacy not be possessions alone.

Let it be wisdom shared.

Love demonstrated.

Families strengthened.

People encouraged.

Lives redirected.

Prayers offered.

Seeds planted.

And Christ revealed.

MY DECLARATION

I am grateful for where I have been.

I am at peace with what I cannot change.

I release what must not follow me into my next season.

I carry the lessons, not the bitterness.

I carry the wisdom, not the wounds.

I carry faith, not fear.

I will live intentionally.

I will love wisely.

I will serve willingly.

I will remain teachable.

I will use my gifts.

I will touch lives.

I will remain in God and God alone.

Five days to go.

I am not simply getting older.

I am becoming deeper.

I am still here.

I am still useful.

I am still learning.

I am still becoming.

And by God''s grace,

THE JOURNEY CONTINUES.

“So teach us to number our days, that we may gain a heart of wisdom.” — Psalm 90:12

Amen. ❤️', '{"src": "/images/posts/fb04232c66bcdec2dfc31a0e3096383c.jpg", "width": 736, "height": 1308}'::jsonb, '', array['family']::text[], 'ending-of-the-month', null, false, 'published', '2026-09-19T11:33:15Z', '', ''),
('the-remaining-days-of-my-life-journey', 'THE REMAINING DAYS OF MY LIFE JOURNEY', 'Friday Morning Prayer & Declaration', 'Journeying into a New Season

Heavenly Father,

Thank You for this beautiful Friday morning.

Thank You for bringing me this far.

Six days from another birthday, I pause—not merely to count the days, but to count the blessings, the lessons, the mercies and the evidence of Your faithfulness.

There were days I thought I would not make it through,
but You brought me through.

There were seasons I did not understand,
but You kept me.

There were moments I was weak,
but Your grace sustained me.

There were things I lost that I thought I could not live without,
yet I discovered that You were enough.

Father, as I prepare to enter another season of my life, help me to enter it with wisdom, not baggage.

Show me what must remain.

Show me what must be released.

Show me what I have learned that must become part of who I am.

And show me what I have carried for too long that no longer belongs in my future.

I don''t want to carry yesterday into a season You are preparing for tomorrow.

I release fear.

I release unnecessary worry.

I release bitterness.

I release old offenses.

I release the need to prove myself.

I release comparison.

I release the burden of being understood by everyone.

I release the things I cannot control.

But I will keep the lessons.

I will keep the wisdom.

I will keep the compassion.

I will keep the faith.

I will keep the memories that remind me of Your goodness.

And I will carry forward everything that has made me wiser and more like Christ.

Lord, teach me to understand that getting older is not simply about adding another number.

It is an invitation to become deeper.

Deeper in You.

Deeper in wisdom.

Deeper in love.

Deeper in discernment.

Deeper in purpose.

Deeper in understanding people.

Deeper in compassion.

Father, I don''t know how many days remain in my earthly journey.

But I know that every day is a gift.

So help me to stop postponing purpose.

Help me to stop waiting for everything to become perfect before I begin to do what is in my heart.

Give me courage to use what You have already placed in my hands.

If I have one person to encourage, let me encourage them.

If I have one person to teach, let me teach.

If someone needs a listening ear, let me listen.

If someone needs a call, let me make the call.

If someone needs a visit, give me the grace to go.

If someone needs prayer, let me pray.

If someone needs practical help and I can help, make me willing.

Let my remaining days become useful days.

Father, there are many people carrying pain—young and old.

Some need care.

Some need direction.

Some need forgiveness.

Some need healing.

Some need someone to notice them.

Open my eyes to the people You want me to touch.

But give me wisdom to know that I cannot carry everybody''s burden.

Help me to love people without trying to become their saviour.

You alone are God.

Teach me to point people toward You while doing my part faithfully.

Lord, in this new season, let my life speak louder than my explanations.

Let my character answer what my words cannot.

Let my peace speak where there has been misunderstanding.

Let my fruit speak where there have been accusations.

Let my usefulness speak where people have questioned my worth.

And keep me humble enough to continue learning.

Father, I don''t want to spend the remaining days of my life looking backward at who hurt me.

I want to look forward at who You are still making me.

I am not finished.

I am still learning.

I am still becoming.

I am still useful.

And by Your grace, my story is still unfolding.

As I count down these six days, prepare my heart for the next season.

May it not simply be a season of more things, but a season of more purpose.

More wisdom.

More peace.

More love.

More service.

More impact.

More fellowship with You.

More lives touched.

More families strengthened.

More people encouraged.

And above everything, more of Jesus in me.

MY DECLARATION

I will not waste the days God gives me.

I will not allow my past to imprison my future.

I will not allow people''s opinions to determine my worth.

I will not measure my journey by another person''s journey.

I will walk with God.

I will remain teachable.

I will love wisely.

I will serve willingly.

I will forgive sincerely.

I will use my gifts.

I will touch lives.

I will make my remaining days count.

Six days to go.

Not just six days closer to another birthday—

six days deeper into gratitude,
six days closer to a new season,
six days of preparing my heart,
six days of remembering that life is a gift,
and six days of saying:

“Lord, whatever remains of my earthly journey, let it belong to You.”

I don''t know how many days I have left.

But I know Who holds my days.

And because my days are in Your hands, Father,

I am not afraid of the future.
I am ready to walk into it with You.

In Jesus'' mighty name,

Amen. Amen. Amen. ❤️', '{"src": "/images/posts/a6a4936d6f7b4a3d76b021cb2ccf817b.jpg", "width": 600, "height": 900}'::jsonb, '', array['prayer']::text[], 'ending-of-the-month', null, true, 'published', '2026-09-19T11:31:54Z', '', ''),
('when-our-label-becomes-our-interpretation', 'WHEN OUR LABEL BECOMES OUR INTERPRETATION', '', 'Sometimes what God intended to be a season of preparation, we call delay.

What was meant to develop endurance, we call punishment.

What was meant to teach us discernment, we call rejection.

What was meant to produce maturity, we call failure.

What was meant to teach us contentment, we call lack.

What was meant to redirect our steps, we call a closed door.

And before we know it, the name we gave the experience becomes more real to us than the lesson God may be trying to teach us through it.

That is why we must be careful with the words we use to interpret our seasons.

“This is delay.”
“This is rejection.”
“This is failure.”
“Nothing is working for me.”
“God has forgotten me.”

Are these facts—or are they conclusions we have reached because we do not yet understand the season?

The danger of naming a season too quickly

When we call something rejection, we may become bitter.

When we call it delay, we may become impatient.

When we call it failure, we may give up.

When we call it abandonment, we may stop trusting.

But if we pause and ask:

“Lord, what if there is something I am supposed to learn here?”

our posture can change.

We begin to observe.

We begin to listen.

We begin to grow.

We begin to understand.

The experience may not have changed, but our understanding of the experience has changed.

And sometimes that change in understanding is where maturity begins.

Endurance Teaching Class

Don''t be too quick to name what you have not yet understood.

You may be looking at a chapter and calling it the whole story.

You may be calling it delay when it is preparation.

You may be calling it rejection when God is teaching you identity.

You may be calling it loss when God is teaching you detachment.

You may be calling it waiting when God is developing endurance.

Before you label the season, ask God to reveal the lesson.

Because what we call the season can determine how we respond to it.

And if we misunderstand the season, we may fight against the very process through which God is trying to build us.

“Lord, before I call it what I think it is, help me understand what You want to teach me through it.”', '{"src": "/images/posts/6d4b1661f5b946755a0137eabc6a8f5b.jpg", "width": 736, "height": 1104}'::jsonb, '', array['family']::text[], null, null, true, 'published', '2026-09-19T11:27:13Z', '', ''),
('prayer-for-the-new-academic-year', 'PRAYER FOR THE NEW ACADEMIC YEAR', 'Handing the New School Season Over to God', 'Heavenly Father, we thank You for the gift of another academic year.

Today, we deliberately hand over this new school season to You. We acknowledge that without You, our efforts are limited, but with You, we can trust the journey ahead.

Father, we commit every school—public and private, primary, secondary and tertiary institutions—into Your hands.

We commit every school environment, classroom, laboratory, playground, hostel, office, road and every place where learning and development will take place.

We commit the school owners, administrators, principals, teachers, lecturers, non-academic staff, cleaners, security personnel, drivers, cooks, caregivers and every worker into Your hands.

We commit every student and child, from the youngest to the oldest, into Your loving care.

We commit every parent, guardian and caregiver who will carry the responsibility of providing, paying fees, buying books, uniforms and other necessities.

We commit the Ministries of Education, Ministers and Commissioners of Education, policymakers, education boards, regulators and everyone responsible for decisions concerning education into Your hands.

Father, from the highest authority to the least person serving in the educational system, let Your kingdom come and let Your will be done.

Where there is corruption, bring righteousness.
Where there is confusion, bring wisdom.
Where there is negligence, awaken responsibility.
Where there is injustice, establish justice.
Where there is abuse of authority, bring accountability.
Where there is selfishness, teach us to serve.

Let mercy, love, wisdom, understanding and integrity reign throughout our educational system.

Father, protect our children.

Let no evil befall them.

Protect them on their way to school, while they are in school and on their way back home.

Protect them from accidents, violence, abuse, exploitation, bullying, harmful influences, dangerous environments and every form of evil.

Give every child the wisdom to make good choices and the courage to speak when something is wrong.

Give parents and caregivers discernment to know what is happening in the lives of the children entrusted to them.

Father, let our schools become places where children are not only educated but also protected, respected, guided and prepared for life.

Give teachers patience to teach and wisdom to understand that they are shaping lives, not merely delivering lessons.

Give them strength when they are tired, encouragement when they are discouraged and provision for their needs.

Strengthen every parent and caregiver.

Father, You know the burden many parents carry to provide school fees, food, transportation, books, uniforms and other necessities.

Be their Provider.

Let no parent be overwhelmed beyond what they can bear.

Open doors of honest provision and give parents wisdom to manage what You place in their hands.

Father, let no child be denied the opportunity to learn because of circumstances beyond their control.

Give wisdom to school owners and administrators to make decisions that protect both the children and the workers.

Let education be handled with responsibility, compassion and integrity.

Father, give our children understanding beyond academic knowledge.

Teach them discipline.
Teach them respect.
Teach them responsibility.
Teach them kindness.
Teach them courage.
Teach them humility.
Teach them how to think, not merely what to think.

Let them discover their gifts and use them for good.

May the knowledge they acquire become useful for their lives and beneficial to their generation.

Father, we pray for the teachers and workers who will encounter difficult children, difficult parents and difficult circumstances.

Give them grace not to respond to pressure with unnecessary harshness.

Give them wisdom to correct without destroying, discipline without humiliating and guide without discouraging.

Let every adult who comes in contact with a child understand the weight of their influence.

Father, make every school environment safer because we have committed it into Your hands.

We seal every school, every classroom, every vehicle, every hostel, every office and every environment connected with education with the blood of Jesus.

We cover every child, teacher, parent and worker with the blood of Jesus.

We reject every plan of the enemy concerning this academic year.

Let every hidden agenda of evil be exposed and brought to nothing.

Let Your light shine where darkness has been operating.

Father, give wisdom to those in authority to make decisions that will benefit the children and the future of our nation.

Let policies be guided by wisdom rather than selfish interest.

Let those entrusted with education remember that they are handling the future of a generation.

Above all, Lord, let Your purpose prevail.

From the highest office to the smallest classroom, let Your will be done.

Let this academic year be a season of growth, wisdom, protection, discovery, discipline, excellence and peace.

And when this academic year comes to an end, may we look back with thanksgiving and say:

“The Lord has kept our children.
The Lord has kept our schools.
The Lord has kept our parents and teachers.
The Lord has been faithful.”

We place the entire academic season into Your hands, Father.

Go before our children.
Walk with them.
Watch over them.
Bring them safely home.

May Your mercy preserve them,
Your love surround them,
Your grace sustain them,
Your wisdom guide them,
and Your peace rest upon them.

No child shall be lost.
No child shall be forgotten.
No evil shall prevail over them.

We declare that this new academic year belongs to You.

Let Your Kingdom come.
Let Your will be done.
In our schools, in our homes and in the lives of our children.

In Jesus'' mighty name,
Amen. Amen. Amen.', '{"src": "/images/posts/d5cfec24ba61ab07a5f232607aa2e11c.jpg", "width": 285, "height": 428}'::jsonb, '', array['prayer']::text[], null, null, true, 'published', '2026-09-19T11:24:19Z', '', ''),
('day-5-follow-up-teaching', '🌿 DAY 5 FOLLOW-UP TEACHING', 'LOVE SPEAKS TRUTH WITH GRACE', 'As we come to the end of our 5-Day Journey to Understanding Love, we need to understand one important truth:

LOVE DOES NOT MEAN SAYING EVERYTHING WE FEEL.

Love has a voice, but love knows how to use its voice.

Sometimes the truth needs to be spoken.
But how we speak the truth matters.

We can be right in what we say and wrong in how we say it.

We can correct someone and still preserve their dignity.

We can disagree without becoming disrespectful.

We can tell the truth without using the truth as a weapon.

LOVE SPEAKS TRUTH WITH GRACE.

Paul says:

“Speaking the truth in love...” — Ephesians 4:15

Before speaking, love asks:

Is it true?
Is it necessary?
Is this the right time?
Is this the right way to say it?
Am I trying to help or simply trying to win?

Because sometimes we say, “I am only telling you the truth,” when what we really mean is, “I want you to feel the pain I am feeling.”

That is not the same thing.

LOVE DOES NOT USE TRUTH TO DESTROY.

LOVE USES TRUTH TO BUILD.

Jesus was full of grace and truth (John 1:14).

This is the balance we need.

Truth without love can become harshness.

Love without truth can become unhealthy tolerance.

But when truth and love walk together, correction can bring growth, relationships can become healthier, and people can feel valued even when they are being challenged.

And this brings us back to everything we have learned during these five days:

Love understands before it concludes.
Love listens before it judges.
Love forgives without denying the hurt.
Love gives people room to grow.
Love tells the truth without destroying the person.
Love seeks restoration, not revenge.

❤️ THE REAL QUESTION IS NOT ONLY, “DO I LOVE?”

The deeper question is:

“Does the way I love look like the love of Christ?”

Because God is love.

The more we understand God, the more we should understand love.

And the more we understand love, the more our relationships should begin to look different.

🌿 OUR 5-DAY JOURNEY MAY BE ENDING, BUT THE REAL JOURNEY IS JUST BEGINNING.

Let us take what we have learned and live it.

In our marriages.
In our homes.
With our children.
With our friends.
In our churches.
In our workplaces.
And even with people who have hurt us.

Let love become more than something we talk about.
Let love become something people experience when they encounter us.

**LOVE GOD.

LOVE PEOPLE.
SPEAK TRUTH.
SHOW GRACE.
SEEK UNDERSTANDING.
CHOOSE LOVE EVERY DAY.**

This is not the end of understanding love.
It is the beginning of living it. ❤️🌿

Faithbuilders Family Outreach
Counselors • Teachers • Intercessors', '{"src": "/images/posts/e41ff961e6df2d3bb50e57adff86cdae.jpg", "width": 480, "height": 600}'::jsonb, '', array['family']::text[], 'enter-the-ark-come-into-christ', null, false, 'published', '2026-09-19T11:21:19Z', '', ''),
('day-4-follow-up-teaching', '🌿 DAY 4 FOLLOW-UP TEACHING', 'LOVE UNDERSTANDS BEFORE IT CONCLUDES', 'Sometimes we are too quick to form an opinion about people.

We hear one person''s version of a story and immediately decide who is right and who is wrong. But the person telling you about someone may not be telling you the whole story.

Before you conclude, pause and ask:

Have I heard both sides?
Do I really know this person?
What might I not know about the situation?
What if I were in their position?

LOVE LISTENS BEFORE IT JUDGES.

This does not mean believing everything someone does is right. It means seeking understanding before passing judgment.

You can disagree with someone and still try to understand them.
You can correct someone without condemning them.
You can recognize wrong behaviour without declaring the whole person bad.

Understanding is not excusing.
Empathy is not agreement.
Listening is not weakness.

THINK ABOUT MARY MAGDALENE

Mary Magdalene before she encountered Jesus was not the same person after she encountered Him.

If people had continued to judge her only by who she used to be, they would have missed the woman Jesus had transformed.

The same is true today.

You may know someone''s yesterday, but you may not know what God is doing in their today.

Never make someone''s past their permanent identity.

James 1:19 reminds us:

“Be quick to listen, slow to speak and slow to become angry.”

So before you make your conclusion about someone:

Slow down.
Listen.
Understand.
Give room for growth.
Then discern wisely.

❤️ LOVE SEEKS UNDERSTANDING BEFORE JUDGMENT.

You may know the chapter they came from, but only God knows the whole story.', '{"src": "/images/posts/51485b76d497a8ed6cb69bfa7e4c3863.jpg", "width": 500, "height": 567}'::jsonb, '', array['family']::text[], 'enter-the-ark-come-into-christ', null, false, 'published', '2026-09-19T11:19:49Z', '', ''),
('day-3-follow-up-teaching', 'DAY 3 FOLLOW-UP TEACHING', 'The Storm Is Not the End', 'When Noah was inside the ark, the flood continued for a long time. The fact that the rain kept falling did not mean God had forgotten him.

Sometimes, when our circumstances remain difficult, we begin to ask:

“Has God forgotten me?”

But Genesis 8:1 says:

> “But God remembered Noah…”



God had not forgotten him.

The ark was still floating.
The waters were still covering the earth.
The storm had not ended yet.

But God was still working.

There are seasons when we cannot see what God is doing. We only see the storm.

But being in a storm does not mean being outside God''s care.

If you belong to Christ, don''t allow the difficulty around you to make you doubt the God who is keeping you.

And remember: being sealed in Christ does not mean we will never experience storms. It means the storms do not have the final word over our lives.

So hold on.

Keep trusting.

Keep praying.

Keep learning from Jesus.

Keep your heart anchored in Him.

> The storm may last for a season, but God''s faithfulness does not have an expiration date.



Thought for the Day

“When you cannot see what God is doing, remember that His silence is not His absence.”

Prayer

Father, when I am in a season I do not understand, help me remember that You have not forgotten me. Keep my heart secure in Christ. Give me grace to remain faithful, hopeful, and peaceful until the waters recede and Your purpose becomes clear. Amen.

God remembered Noah.
God sees you.
God is still with you. 🌿🙏🏾', '{"src": "/images/posts/7409a915e2dd58d096e0e2ca67f01f6f.jpg", "width": 736, "height": 1104}'::jsonb, '', array['family']::text[], 'enter-the-ark-come-into-christ', null, false, 'published', '2026-09-19T11:13:12Z', '', ''),
('dont-measure-your-success-by-another-persons-success', 'Don''t Measure Your Success by Another Person''s Success', 'Do not measure your success by another person''s success.', 'Good morning, family and friends.

Do not measure your success by another person''s success.

People arrive at different destinations through different routes. Some people''s journey flows quickly; others move slowly, with many pauses and challenges.

Your journey may not look like someone else''s, but that does not mean you are failing.

Sometimes what delays us is not the road itself, but the time we spend looking at another person''s road.

When you keep watching where someone else is going, you may lose focus on where you are going.

So, remove comparison from your way.

Stay on your path.
Be patient.
Keep learning.
Keep working.
Keep praying.
Keep moving.

Your pace may be different, but your journey is still valuable.

> Everyone does not have to arrive at the same time. What matters is that you keep moving in the right direction.



Don''t let another person''s success make you despise your own progress.

Focus on your lane, trust God''s timing, and keep going. Your journey is still unfolding. 🙏🏾🌿', '{"src": "/images/posts/c5e3f2643388eabfbcbdd4346ba42b40.jpg", "width": 360, "height": 640}'::jsonb, '', array['mentorship']::text[], null, null, true, 'published', '2026-09-19T11:11:00Z', '', ''),
('day-2-follow-up-teaching', 'DAY 2 FOLLOW-UP TEACHING', 'God Shut Him In — Secure in Christ', 'When Noah entered the ark, the Bible says:

> “Then the LORD shut him in.” — Genesis 7:16



Noah did his part—he believed God and entered the ark. God did the rest.

This gives us a beautiful picture of our life in Christ.

We come to Christ by faith, but our security is not based on how perfect we are. It is based on God''s faithfulness.

Ephesians 1:13 tells us that when we believed, we were “marked in him with a seal, the promised Holy Spirit.”

Being sealed in Christ does not mean we will never face storms.

It means the storm does not have the final authority over our identity.

We may face pressure, disappointment, temptation, rejection, or difficult circumstances, but we remain God''s children.

The world may change around us, but our position in Christ remains secure.

So when you are going through a storm, don''t keep asking:

“Will I make it?”

Remember:

“I belong to Christ. He is with me. He will keep me.”

And because we are secure in Him, we can continue learning from Him and allowing His character to grow in us.

Thought for the Day

> “Our security in Christ is not based on our perfection but on God''s faithfulness.”



Prayer

Lord Jesus, thank You that I belong to You. When the storms of life come, help me to remain secure in Your love and faithful to Your ways. Keep me from fear, and help me trust Your promises. Let my confidence in You become stronger every day. Amen.

The storm may rage outside, but we remain held by God. 🌿🙏🏾', '{"src": "/images/posts/a1ff34c92fb7c83615a9a53650b01270.jpg", "width": 1199, "height": 677}'::jsonb, '', array['family']::text[], 'enter-the-ark-come-into-christ', null, false, 'published', '2026-09-19T11:08:45Z', '', ''),
('day-1-follow-up-teaching', 'DAY 1 FOLLOW-UP TEACHING', 'Enter the Ark — Come Into Christ', 'In Noah''s generation, the ark was God''s provision for preservation. Noah did not build the ark and then wait for the flood before entering. He believed God, obeyed, and entered.

Today, Christ is our place of salvation.

Jesus is not simply someone we learn about. He is the One we are called to come to, trust, follow, and remain in.

When we come to Christ, we receive forgiveness, a new beginning, and a new identity.

The world around us may be full of confusion, pressure, fear, and changing values, but we don''t have to allow those things to determine who we become.

We have entered into Christ.

That means our old life no longer has to control us.

Our environment may change, but our identity in Christ remains.

The important question is not only:

“Am I around the world?”

But:

“Is the world becoming my teacher?”

Let us remain close to Jesus, learn from Him, and allow His Word and Spirit to shape our lives.

Thought for the Day

> “The storm may be around you, but when Christ is your refuge, the storm does not have to become your character.”



Prayer

Lord Jesus, I choose to come to You and remain in You. Help me not to allow the world around me to change the new person You are forming in me. Teach me Your ways, strengthen my faith, and keep my heart anchored in You. May Christ be seen in the way I live. Amen.

Come to Christ.
Remain in Christ.
Become like Christ. 🌿🙏🏾', '{"src": "/images/posts/be47dc9596ddf67e65defa17fbc22cf4.jpg", "width": 1024, "height": 1536}'::jsonb, '', array['family']::text[], 'enter-the-ark-come-into-christ', null, true, 'published', '2026-09-19T11:06:38Z', '', ''),
('new-week-new-season-prayer', '🌙 NEW WEEK • NEW SEASON PRAYER', 'Good morning family and friends, it''s another beautiful Sunday a beginning of a new week and a new season, a new us old things have passed away, we are in new us.', 'A Prayer to Begin Again

Father, in the name of Jesus, we thank You for bringing us into a new week and a new season.

We leave behind what ended with the past week and step forward with renewed faith, fresh hope and a heart ready to learn.

In the name of Jesus, we reject every evil intention, every work of darkness and every plan that is not of God against us, our homes, our marriages, our children and all that concerns us.

We declare peace, progress, love, kindness and favour over this new season.

Lord, as we continue our journey of becoming more like Jesus, help us not to be distracted by things that do not produce love, peace and spiritual growth.

Give us wisdom to manage everything You have entrusted to us—our relationships, marriages, children, finances, gifts, opportunities, time and influence.

Teach us to communicate without blame and control.

Teach us to listen before responding.

Teach us to correct without condemning.

Teach us to disagree without destroying.

Teach us to forgive without keeping records of wrongs.

And Lord, heal every old hurt that has been influencing our present.

Heal the wounds we have hidden.
Heal the disappointments we have carried.
Heal the words that still hurt.
Heal the experiences that have made us afraid to trust and love.

Help us not to carry yesterday''s pain into today''s relationships.

Where we have made mistakes, give us wisdom to learn.

Where we have hurt others, give us humility to make things right.

Where we have been hurt, give us grace to heal.

Where we have lost our way, lead us back to Your purpose.

Father, let this new season not only change our circumstances—change us.

Give us a renewed mind, a softer heart, wiser words and better responses.

May our Christianity be seen in the way we love, forgive, communicate, serve and treat people.

We declare over this new week:

We will grow.
We will heal.
We will learn.
We will love better.
We will communicate better.
We will manage wisely.
We will walk in peace.
We will become more like Jesus.

May this new season favour us.

May God''s wisdom guide us, His peace guard us, His grace sustain us and His presence go before us.

We enter this new week without fear, without bitterness and without unnecessary distractions.

We enter with faith, wisdom, peace, love, hope and expectation.

In Jesus'' mighty name,

AMEN! AMEN! AMEN! 🙏🏽❤️

WELCOME TO A NEW WEEK.

WELCOME TO A NEW SEASON.
MAY WE BECOME MORE LIKE JESUS. 🌿✨', '{"src": "/images/posts/76b762fb073c166232e24c3906f20f5c.jpg", "width": 1200, "height": 1500}'::jsonb, '', array['prayer']::text[], null, null, true, 'published', '2026-09-19T10:58:34Z', '', ''),
('weekend-closing-prayer', '🙏🏽 WEEKEND CLOSING PRAYER', 'Ending Wickedness, Weakness & Negativity', 'Father, in the name of Jesus, we thank You for bringing us safely to the end of another week.

Before we enter a new week and a new season, we surrender everything that does not represent You.

In the name of Jesus, let every form of wickedness working against our lives, homes, marriages, children and relationships come to an end.

Let every evil intention, manipulation, confusion, hatred, bitterness and negativity lose its power over us.

We put an end to every weakness that keeps making us repeat what we have already decided to leave behind.

Weakness to anger—end.
Weakness to unforgiveness—end.
Weakness to blame and control—end.
Weakness to fear—end.
Weakness to negative thinking—end.
Weakness to unhealthy reactions—end.

Lord, give us the strength to become what You are teaching us to become.

We refuse to carry old wounds, old arguments, old offenses and old disappointments into a new week.

Whatever needs to end, give us grace to end it.
Whatever needs to heal, heal it.
Whatever needs to change, change it.
Whatever needs to be released, give us courage to release it.

Father, let negativity end with this week.

We will not allow yesterday''s pain to control tomorrow''s decisions.

We will not punish people who did not hurt us for the wounds of those who did.

We will not allow fear to speak louder than faith.

We will not allow our past mistakes to become our identity.

We will not allow bitterness to occupy the space where love should live.

As we prepare to enter a new week, clean our hearts, renew our minds and strengthen our spirits.

Teach us to communicate without blame, love without control, correct without condemnation, forgive without keeping records, and listen without assuming.

Give us wisdom to manage everything You have entrusted to us.

Let wickedness end.
Let weakness end.
Let negativity end.
Let confusion end.
Let bitterness end.
Let unnecessary conflict end.

And let peace, wisdom, healing, love, kindness, self-control, understanding and progress begin.

Lord, as we cross from this week into a new one, may we not simply enter a new week with the same old ways.

Make us new in our thinking.
New in our attitudes.
New in our communication.
New in our relationships.
New in our responses.

Help us to continue our journey of becoming more like Jesus.

We declare that what ended this weekend will not follow us into the new week.

We enter the new week with clean hearts, renewed minds, stronger faith and fresh hope.

The old is behind us.
The new is before us.
Grace is ahead of us.
God is with us.

In Jesus'' mighty name,

AMEN! AMEN! AMEN! 🙏🏽❤️

We close this week in peace and enter the new week with God.', null, '', array['prayer']::text[], null, null, true, 'published', '2026-09-19T10:51:38Z', '', ''),
('when-you-need-someone-to-listen', 'When You Need Someone to Listen', 'Sometimes the first step toward finding a way forward is simply having a safe place to speak honestly.', 'There are things people carry quietly.

A concern about their marriage.

A struggle with their children.

A decision they do not know how to make.

A mistake they are afraid to talk about.

A question about their faith.

Sometimes, the hardest part is not knowing what to do. It is feeling that there is nobody you can talk to.

**You do not have to carry everything alone**

Asking for counsel does not mean that you are weak.

It means that you recognize the value of perspective.

There are moments when our emotions make it difficult to see clearly. A trusted and compassionate person can help us slow down, examine what is happening, and consider a healthier way forward.

Good counsel does not take responsibility for your life away from you.

It helps you understand it better.

**A safe conversation matters**

People need places where they can speak without immediately being condemned.

That does not mean that difficult truths should be avoided.

It means that truth can be communicated with compassion.

Sometimes, people are already aware that something needs to change. What they need is someone willing to walk with them through the process.

**There is always room to grow**

Whatever season you may be experiencing, remember that one difficult chapter does not have to become the entire story.

There is room for reflection.

There is room for forgiveness.

There is room for wisdom.

There is room for change.

And there is room to begin again.

**Sometimes, the first step forward is simply opening up.**', '{"src": "/images/posts/patrick-fore-b_SHPU5M3nk-unsplash.jpg", "width": 1600, "height": 1067}'::jsonb, '', array['family']::text[], null, null, true, 'published', '2026-08-09T05:20:13Z', '', ''),
('to-the-young-person-searching-for-direction', 'To the Young Person Searching for Direction', 'You do not have to have your entire life figured out today. Growth is a journey, and every season has something to teach you.', 'There is a lot of pressure on young people today.

You are expected to know what you want to become, where you are going, what career you will pursue, and sometimes even who you are supposed to be.

But life does not always work that way.

There are seasons when you have questions without answers.

There are moments when your friends seem to be moving ahead while you feel as though you are standing still.

Do not allow that feeling to convince you that your life has no direction.

##Your journey is your own

Everyone does not discover purpose at the same age.

Some people discover what they love early. Others need time, experience, mistakes, mentorship, and reflection before they begin to understand their path.

Do not measure your entire journey against someone else''s chapter.

Instead, ask yourself:

##What am I learning?

##What kind of person am I becoming?

##What gifts and abilities have I been given?

These questions can be more valuable than simply asking how quickly you are progressing.

##Seek wise people

One of the greatest gifts a young person can have is access to people who are willing to guide them.

Find mentors.

Ask questions.

Listen to people who have walked paths you are only beginning to understand.

You do not have to make every mistake yourself.

Wisdom allows us to learn from the experiences of others.

##Keep growing

Your current circumstances do not have to define your future.

Keep learning.

Keep developing your character.

Keep building meaningful relationships.

Keep your faith.

And when you are uncertain, do not be afraid to ask for help.

There is strength in saying, **"I don''t know. Can you help me?"**

Your journey is still unfolding.

Give yourself permission to grow.

**You may not see the whole road yet, but that does not mean there is no road ahead.**', '{"src": "/images/posts/monica-melton-oc_XTqWezp4-unsplash.jpg", "width": 1600, "height": 1067}'::jsonb, '', array['mentorship']::text[], null, null, true, 'published', '2026-08-09T05:16:31Z', '', ''),
('when-communication-becomes-the-bridge', 'When Communication Becomes the Bridge', 'Strong families are not built by avoiding difficult conversations. They are built when people learn to speak, listen, forgive, and understand one another.', 'A home can be filled with love and still struggle with communication.

Sometimes, the problem is not that people do not care about one another. It is that they have stopped knowing how to express what they feel.

A husband may be carrying concerns he has never learned to communicate. A wife may feel unheard. Children may withdraw because they believe nobody understands them.

Over time, silence can create a distance that was never intended.

##Learning to listen

Communication begins with listening.

Before we rush to defend ourselves, explain our position, or point out what someone else has done wrong, we should learn to listen to understand.

A conversation changes when the person speaking feels safe enough to be honest.

This does not mean that every opinion is correct or that every disagreement will disappear. It simply means that people are given room to express themselves without immediately being judged.

##Building a healthier home

A healthy home is not a home without disagreement.

It is a home where disagreement does not destroy respect.

There will be difficult conversations. There will be misunderstandings. There will be moments when patience is tested.

But these moments can also become opportunities to understand one another more deeply.

Sometimes, a simple conversation can become the beginning of restoration.

Sometimes, saying "I understand" can mean more than saying "I am right."

##A reminder

If your home is going through a difficult season, do not assume that distance must become permanent.

Start with a conversation.

Start with listening.

Start with humility.

And when the conversation is difficult, remember that seeking wise counsel is not a sign of weakness. Sometimes, having someone help you see the situation differently can make all the difference.

**Strong homes are built one conversation at a time.**', '{"src": "/images/posts/priscilla-du-preez-7s3biR6HATU-unsplash.jpg", "width": 1600, "height": 1067}'::jsonb, '', array['family']::text[], null, null, true, 'published', '2026-08-09T05:13:39Z', '', ''),
('building-strong-homes', 'Building Strong Homes', 'A strong Christian home requires love, patience and communication.', '## Communication

Healthy communication requires listening and understanding.

> A home is built intentionally.

### Three things that matter

- Love
- Patience
- Forgiveness', null, '', array['marriage']::text[], null, null, false, 'published', '2026-08-09T01:53:09Z', '', '')
on conflict (slug) do nothing;
