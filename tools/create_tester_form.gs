/**
 * Creates the anonymous Unscroll tester form (spec §10.2).
 * How to use: go to script.google.com → New project → paste this file → Run `createTesterForm`
 * → allow access → open the form link printed in the log (View → Logs).
 * Responses: in the form, Responses → ⋮ → Download responses (.csv) → save as inputs/testing/tester-form-export.csv,
 * then run `npm run sus`. The "SUS 1" … "SUS 10" titles are what the script looks for, so don't rename them.
 * No email addresses or names are collected.
 */
function createTesterForm() {
  var form = FormApp.create('Unscroll website: tester feedback');
  form.setDescription(
    'Anonymous feedback for a university class project. Use the tester code you were given (T1–T5), not your name. ' +
    'You can stop at any time. Takes about 3 minutes.'
  );
  form.setCollectEmail(false);
  form.setLimitOneResponsePerUser(false); // would require sign-in
  form.setAllowResponseEdits(false);
  form.setShowLinkToRespondAgain(false);

  form.addListItem().setTitle('Tester code').setChoiceValues(['T1', 'T2', 'T3', 'T4', 'T5']).setRequired(true);
  form.addMultipleChoiceItem().setTitle('Device you used').setChoiceValues(['Android phone', 'iPhone', 'Windows laptop', 'Mac']).showOtherOption(true).setRequired(true);

  form.addSectionHeaderItem().setTitle('Tasks');
  form.addMultipleChoiceItem().setTitle('Task A (choose a tool): did you finish it?').setChoiceValues(['Yes', 'Partly', 'No']).setRequired(true);
  form.addListItem().setTitle('Task B: which guide did you follow?')
    .setChoiceValues(['G1 Digital Wellbeing', 'G2 Instagram limits', 'G3 LeechBlock NG', 'G4 Unhook', 'G5 Google checkups + Have I Been Pwned']).setRequired(true);
  form.addMultipleChoiceItem().setTitle('Task B (follow the guide): did you finish it?').setChoiceValues(['Yes', 'Partly', 'No']).setRequired(true);
  form.addTextItem().setTitle('Roughly how many minutes did Task B take?')
    .setValidation(FormApp.createTextValidation().requireNumberBetween(0, 120).setHelpText('A number of minutes, e.g. 6').build());
  form.addParagraphTextItem().setTitle('Any problems while doing the tasks?');

  form.addSectionHeaderItem().setTitle('About the website')
    .setHelpText('1 = Strongly disagree, 5 = Strongly agree. Answer quickly; your first reaction is best.');
  var sus = [
    'I think that I would like to use this website frequently.',
    'I found the website unnecessarily complex.',
    'I thought the website was easy to use.',
    'I think that I would need the support of a technical person to be able to use this website.',
    'I found the various functions in this website were well integrated.',
    'I thought there was too much inconsistency in this website.',
    'I would imagine that most people would learn to use this website very quickly.',
    'I found the website very cumbersome to use.',
    'I felt very confident using the website.',
    'I needed to learn a lot of things before I could get going with this website.'
  ];
  for (var i = 0; i < sus.length; i++) {
    form.addScaleItem().setTitle('SUS ' + (i + 1) + ': ' + sus[i]).setBounds(1, 5)
      .setLabels('Strongly disagree', 'Strongly agree').setRequired(true);
  }

  form.addParagraphTextItem().setTitle('What confused you?');
  form.addParagraphTextItem().setTitle('What would you change?');

  Logger.log('Share this link with testers: ' + form.getPublishedUrl());
  Logger.log('Edit the form here: ' + form.getEditUrl());
}
