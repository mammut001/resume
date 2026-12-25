import { pageUrl } from './site';

export const guidePath = (slug: string) => pageUrl('en', '/guides/' + slug);

export const guides = [
  {
    slug: 'natural-language-photo-search',
    title: 'How do I find an iPhone photo when I only remember a detail?',
    answer:
      'Start with the detail you remember. In PhotoAgent, type or say “dog at the beach” and check the matches before adding a place or date.',
    shot: 'results',
    steps: [
      [
        'Describe one thing',
        'Try “dog” first. If there are hundreds of results, add the setting, such as “dog at the beach”. Leave out details you are guessing about.',
      ],
      [
        'Narrow by time or place',
        'For a trip, try “photos from Tokyo last spring”. If the photo is missing, remove the location. A saved copy may have no location information.',
      ],
      [
        'Use a near match',
        'Open a close result and tap More Like This. This is useful when you remember the scene better than the words to describe it.',
      ],
    ],
    question: 'Why do I only see a few results?',
    tip: 'Check which photos you allowed PhotoAgent to access. If indexing is still in progress, wait for more photos to be ready and repeat the search. Basic search works without the optional models.',
  },
  {
    slug: 'delete-old-screenshots',
    title: 'How do I clean up iPhone screenshots older than a year?',
    answer:
      'Search for “screenshots older than a year” in PhotoAgent. Review the dates and keep receipts, tickets and messages you may still need before deleting a batch.',
    shot: 'review',
    steps: [
      [
        'Check the cutoff',
        'Open a few matches near the one-year mark. If the results look unexpected, try “all screenshots” and check the dates before narrowing the search.',
      ],
      [
        'Set aside important records',
        'Review small text at full size. Remove anything you want to keep from the deletion selection. Adding a photo to an album does not make a backup.',
      ],
      [
        'Check the batch twice',
        'Start with a few obvious throwaways. Read the item count and space estimate in PhotoAgent, then review the iOS confirmation before approving the deletion.',
      ],
    ],
    question: 'What if I accidentally include a receipt?',
    tip: 'Cancel before confirming and adjust your selection. If you already deleted it, check Recently Deleted in Photos before emptying anything.',
  },
  {
    slug: 'compare-similar-photos',
    title: 'How do I choose the best of several similar iPhone photos?',
    answer:
      'Open the duplicate suggestions in PhotoAgent and compare each group. The suggested best shot is a starting point. You choose which pictures to keep.',
    shot: 'duplicates',
    steps: [
      [
        'Start with one group',
        'Search for “duplicates”. For a burst of slightly different poses, open one picture and use More Like This to look for related shots.',
      ],
      [
        'Compare the details',
        'Open the pictures at full size. Check eyes, focus and framing. Keep both versions if one is an edit or captures a different moment.',
      ],
      [
        'Review what will go',
        'Use the option to select all but the best shot only after checking the suggested keeper. Deselect any extra favorites and check the final count before confirming.',
      ],
    ],
    question: 'Will similar pictures disappear automatically?',
    tip: 'No. Similarity results are suggestions. You can inspect the whole group and leave your library unchanged.',
  },
  {
    slug: 'private-photo-search',
    title: 'Can I search my iPhone photos without uploading them to an AI service?',
    answer:
      'Yes. PhotoAgent analyzes photos on your iPhone and does not require an account. You can type a search directly in the app without sharing a photo in a chat.',
    shot: 'settings',
    steps: [
      [
        'Choose what to share with the app',
        'Start with a small selection of photos if you want to test access first. Search results can only include items PhotoAgent can read.',
      ],
      [
        'Try a local search',
        'Type “receipts” and inspect the matches. For screenshots, text recognition runs on your device. There is no need to paste a receipt or its contents into an external service.',
      ],
      [
        'Check optional downloads',
        'Basic search works without the optional search models. If you enable them, allow time for the model downloads and indexing before trying a more detailed description.',
      ],
    ],
    question: 'Does on-device analysis mean I never need a connection?',
    tip: 'No. Apple may download a model, and iCloud Photos may need to fetch a copy of an image that is not stored locally. PhotoAgent does not control your iCloud sync settings.',
  },
  {
    slug: 'find-large-videos',
    title: 'How can I find large videos taking up space on my iPhone?',
    answer:
      'Use the large videos cleanup in PhotoAgent to review recordings and estimate the size of a selection before deleting anything.',
    shot: 'confirm',
    steps: [
      [
        'Look for recordings you recognize',
        'Start with large videos. Look for old screen recordings, repeated takes or clips you already exported.',
      ],
      [
        'Check the whole clip',
        'Play the beginning and end before deciding. If you need a copy, verify that the separate backup opens and plays before deleting the library item.',
      ],
      [
        'Compare the estimate',
        'Select one or two clips and read the size at confirmation. Cancel to change the batch. If you use iCloud Photos, remember that deletions can sync to your other devices.',
      ],
    ],
    question: 'Why might the free space change by less than the estimate?',
    tip: 'The selected files may only be partly stored on your phone. Deleted items can also remain in Recently Deleted. Check iPhone Storage before deciding whether to remove more.',
  },
] as const;
