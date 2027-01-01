// Every optional part, for programs that read any input without waiting.
import * as credentials from './credentials.js';
import * as dataIntegrity from './data-integrity.js';
import * as dl from './dl.js';
import * as md from './md.js';
import * as mdCredentials from './md-credentials.js';
import * as mdProofs from './md-proofs.js';
import * as mdQa from './md-qa.js';
import * as mdTestChecks from './md-test-checks.js';
import * as le from './le.js';
import * as leAnswers from './le-answers.js';
import * as leExplain from './le-explain.js';
import * as leModel from './le-model.js';
import * as odrl from './odrl.js';
import * as owl2rl from './owl2rl.js';
import * as pl from './pl.js';
import * as rdfLogic from './rdf-logic.js';
import * as sparql from './sparql.js';
import * as sparqlUpdate from './sparql-update.js';
import * as srl from './srl.js';
import * as srlConstruct from './srl-construct.js';
import { optional } from './optional.js';

Object.assign(optional, { credentials, dataIntegrity, dl, md, mdCredentials, mdProofs, mdQa, mdTestChecks, le, leAnswers, leExplain, leModel, odrl, owl2rl, pl, rdfLogic, sparql, sparqlUpdate, srl, srlConstruct });
