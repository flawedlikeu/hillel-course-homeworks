import { daysAgoInThisMonth } from '../utils/format.js'

export const createSampleExpenses = () => [
  { id: 'sample-1', title: 'Weekly groceries', amount: 1840, categoryId: 'groceries', date: daysAgoInThisMonth(1) },
  { id: 'sample-2', title: 'Coffee with friends', amount: 320, categoryId: 'cafes', date: daysAgoInThisMonth(2) },
  { id: 'sample-3', title: 'Metro pass', amount: 520, categoryId: 'transport', date: daysAgoInThisMonth(4) },
  { id: 'sample-4', title: 'Internet bill', amount: 400, categoryId: 'home', date: daysAgoInThisMonth(5) },
  { id: 'sample-5', title: 'Vitamins', amount: 610, categoryId: 'health', date: daysAgoInThisMonth(6) },
  { id: 'sample-6', title: 'Cinema tickets', amount: 450, categoryId: 'fun', date: daysAgoInThisMonth(7) },
]
