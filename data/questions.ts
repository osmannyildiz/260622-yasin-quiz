export type Question = {
  id: number;
  prompt: string;
  options: string[];
  // index into the ORIGINAL options array of the correct answer
  correct: number;
};

// Questions transcribed verbatim from the OCR output. Questions 9 and 12 are
// omitted because their answer options were lost in the scan.
export const questions: Question[] = [
  {
    id: 1,
    prompt: "Which is true about information heard from the grapevine?",
    options: [
      "It is formal information.",
      "It is from an external source.",
      "It is informal information.",
      "It is officially sanctioned by the organization.",
    ],
    correct: 2,
  },
  {
    id: 2,
    prompt:
      "Rachel is applying to business school programs. She has been avoiding schools that do not require an entrance exam, because she thinks the program might not be rigorous enough if they accept too many people. At the same time, she is also avoiding the most elite schools in her area because she is worried those programs will be too challenging. Based on the McClelland's acquired needs theory, what type of need is strongest for Rachel?",
    options: ["Power", "Achievement", "Affiliation", "Status"],
    correct: 1,
  },
  {
    id: 3,
    prompt: "Which of the following is an example of an extrinsic reward?",
    options: [
      "A worker got transferred to another department to show off the innovations he had made.",
      "A worker increased the productivity of his company and was rewarded by having more autonomy in the decision-making process.",
      "A worker did a very good job and will be given more meaningful work.",
      "A worker met a sales quota and was awarded a large bonus to his salary.",
    ],
    correct: 3,
  },
  {
    id: 4,
    prompt: "True leadership is defined by the ability to —",
    options: [
      "use power in a positive or negative way",
      "influence others and show them a vision",
      "use authority to coerce others to follow a vision",
      "give others orders to do something",
    ],
    correct: 1,
  },
  {
    id: 5,
    prompt:
      "Which of the following parties would NOT represent an example of external communication?",
    options: [
      "Manufacturer",
      "Investor",
      "Human resource manager",
      "Customer",
    ],
    correct: 2,
  },
  {
    id: 6,
    prompt:
      "Why does the Equity Theory believe that the number of inputs must be equal to the number of outputs?",
    options: [
      "Because shareholders will receive more money from the company if this balance occurs.",
      "Because managers will develop more authority if this balance occurs.",
      "Because employee creativity will increase if this balance occurs.",
      "Because employees will be more productive if this balance occurs.",
    ],
    correct: 3,
  },
  {
    id: 7,
    prompt:
      "Tom is the manager of a sales team. Becky is one of his employees with a need for affiliation. What type of work environment would be most beneficial to Becky?",
    options: [
      "A cooperative team environment",
      "A competitive team environment",
      "A leadership environment",
      "A self-directed environment",
    ],
    correct: 0,
  },
  {
    id: 8,
    prompt:
      "Manager Mike offered incentives, allowed his employees to voice their opinions, and communicated positive messages. How do these actions demonstrate good leadership?",
    options: [
      "By avoiding failure",
      "By increasing morale",
      "By promoting task delegation",
      "By encouraging shared knowledge",
    ],
    correct: 1,
  },
  {
    id: 9,
    prompt:
      "Which type of leader is concerned with making employees happy by supporting, developing and accommodating them?",
    options: [
      "people-oriented",
      "task-oriented",
      "servant-oriented",
      "self-oriented",
    ],
    correct: 0,
  },
  {
    id: 10,
    prompt:
      "What does a manager need to provide in order to satisfy his employees' physiological needs?",
    options: [
      "A high enough salary, motivating and stimulating bonuses and the possibility to advance higher in the company hierarchy based on performance",
      "Access to a gym, a parking place that is close to work, and at least 4 weeks of vacation in a year.",
      "Comfortable working conditions, reasonable work hours, and the necessary breaks to use the bathroom and eat and/or drink.",
      "A suitable working team and a team leader that will be able to recognize the problems in the company environment and positively act to solve these problems.",
    ],
    correct: 2,
  },
  {
    id: 11,
    prompt:
      "Mr. Levenda, Assistant Superintendent of Curriculum at Valley School District, sends a memo to all teachers requesting that the DVMA and DVRA must be administered by quarter's end so struggling students can be referred for additional RTI and MTSS. Mr. Levenda's use of acronyms confuses many new teachers. This scenario illustrates what type of barrier?",
    options: ["Gender", "Status", "Cultural", "Language"],
    correct: 3,
  },
  {
    id: 12,
    prompt:
      "A leader who influences employees to conceptualize the future state of organization is ... .",
    options: [
      "setting a clear vision",
      "building morale",
      "motivating employees",
      "managing employees",
    ],
    correct: 0,
  },
  {
    id: 13,
    prompt:
      "Jim's manager catches him breaking one of the company rules. He decides that best course of action will be to take away company privileges as a response. In terms of Thorndike's theory, how is Jim's manager responding to the incident?",
    options: [
      "He is using negative reinforcement in order to decrease the probability of repeated inappropriate behavior on Jim's part.",
      "He is using avoidance in order to show Jim what sort of things to expect whenever he breaks a rule.",
      "He is using positive reinforcement in order to decrease the probability of repeated inappropriate behavior on Jim's part.",
      "He is using punishment in order to decrease the probability of repeated inappropriate behavior on Jim's part.",
    ],
    correct: 3,
  },
  {
    id: 14,
    prompt:
      "Thomas from marketing and James from accounting have been appointed to formulate the company's new PR strategy. They are both heads of a department, and the upper management wants them to cooperate in forming this new strategy. Why is their discussion of a new strategy an example of horizontal communication?",
    options: [
      "Because it is focused on the development of a new strategy",
      "Because they are of the same rank in managerial hierarchy",
      "Because the emphasis is on cooperation",
      "Because it is focused on providing feedback and new ideas",
    ],
    correct: 1,
  },
  {
    id: 15,
    prompt: "Which of the following actions is an example of good leadership?",
    options: [
      "Showing more concern for organizational goals than employees",
      "Remaining aloof from employees, especially subordinates",
      "Allowing employees to decide what needs to be accomplished",
      "Motivating employees toward higher levels of productivity",
    ],
    correct: 3,
  },
  {
    id: 16,
    prompt: "A leader can BEST motivate employees by —",
    options: [
      "giving the employees pay raises and bonuses as a way to recognize good work",
      "constantly emphasizing the mission of the company and the employees' role in making the business successful",
      "learning about the employees' needs and wants and recognizing their good work",
      "ensuring the employees have clear instructions so that they can be more efficient at their jobs",
    ],
    correct: 2,
  },
  {
    id: 17,
    prompt: "How can a leader lose power?",
    options: [
      "If the leader is too personally invested in his/her cause",
      "If the leader fails to motivate and inspire his/her followers",
      "If the leader takes the time to invest in his/her followers",
      "If the leader takes his/her position too seriously and devotes too much time to it",
    ],
    correct: 1,
  },
  {
    id: 18,
    prompt:
      "What leadership philosophy best encompasses the statement 'Friday is Save the Whales Day, and I would like us all to wear orange in support of this great cause.'?",
    options: ["Authoritarian", "Laissez-faire", "Democratic", "Innovative"],
    correct: 2,
  },
  {
    id: 19,
    prompt:
      "Which of the following is a characteristic of a task-oriented leader?",
    options: [
      "staying accountable for assigning work",
      "focusing on employee motivation",
      "collaborating with employees on goal setting",
      "ensuring everyone does the work they are most comfortable doing",
    ],
    correct: 0,
  },
  {
    id: 20,
    prompt:
      "You are working for a large international company. One of your project proposals raised the revenue of your department. Your boss said, 'You are an exemplary employee and your work ethic and efficiency is at such a level that the entire company should strive towards it.' Which of Maslow's five needs would your boss's comment satisfy?",
    options: [
      "Sociological needs",
      "Social needs",
      "Esteem needs",
      "Physiological needs",
    ],
    correct: 2,
  },
  {
    id: 21,
    prompt:
      "Based on the Equity Theory, which of the following is NOT an example of an output?",
    options: [
      "Employees having a feeling that their job position is secure.",
      "Employees getting a regular monthly salary for doing their job.",
      "Employees being flexible and adaptable about their work environment.",
      "Employees having the sense that they have additional autonomy and authority in their work environment.",
    ],
    correct: 2,
  },
  {
    id: 22,
    prompt:
      "Which element of effective communication provides useful information to help the receiver of the message understand a particular subject?",
    options: ["Practical", "Clear & Concise", "Factual", "Direct"],
    correct: 0,
  },
  {
    id: 23,
    prompt:
      "Carlos calls his work group every morning to let them know what they have to be working on for the day. He makes sure that the information provides direction on what each employee needs to do and that the work assigned is doable. Carlos wants to ensure that whenever he communicates to his employees, the information provided is easy to understand. What element of effective communication is Carlos MOST focused on?",
    options: ["Persuasive", "Practical", "Factual", "Concise and clear"],
    correct: 3,
  },
  {
    id: 24,
    prompt:
      "Your manager generally talks over you, interrupts you, and cuts you off when you are talking during one-on-one meetings. What is your manager demonstrating concerning effective listening?",
    options: [
      "That he is presenting a barrier to effective listening",
      "That he is changing the conversation",
      "That he is capable of giving good advice",
      "That he is ensuring the communication continues",
    ],
    correct: 0,
  },
  {
    id: 25,
    prompt: "Why is it better to be in the in-group rather than the out-group?",
    options: [
      "The impact of the members of the group is far less pronounced.",
      "The work is less challenging and less critical.",
      "The communication is more directive than give and take.",
      "The manager trusts the members in this group and begins to bond with them.",
    ],
    correct: 3,
  },
];
