
import sys

try:
    with open('D:/Academics/Reserch projects/Datasets/student_interactions_10000.csv', 'r') as f:
        header = f.readline()
        sys.stdout.write(header)
except FileNotFoundError:
    sys.stderr.write("Error: File not found.")
except Exception as e:
    sys.stderr.write(f"An error occurred: {e}")
