#!/usr/bin/env python3

import os
import sys
import warnings

# Suppress warnings about syntax in the code
warnings.filterwarnings("ignore", category=SyntaxWarning)

sys.path.append("src")
os.chdir(os.path.dirname(os.path.realpath(__file__)))

import main

main.main()
